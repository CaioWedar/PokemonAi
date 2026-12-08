/** Labels in the same order as data.yaml (nc: 5). */
const POKEMON_LABELS: string[] = [
  "Eevee",
  "Gengar",
  "Lapras",
  "Scyther",
  "Snorlax",
];

const CONFIDENCE_THRESHOLD = 0.25;
export const DISPLAY_THRESHOLD = 0.5;
const IOU_THRESHOLD = 0.45;
const MAX_CANDIDATES = 300;

export const INFERENCE_INTERVAL_MS = 350;
// Consecutive agreeing inferences needed to lock on (~1 s at 350 ms).
export const LOCK_STREAK = 3;

export type DetectionBox = {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
};

type RawBox = {
  x: number;
  y: number;
  width: number;
  height: number;
  classIdx: number;
  score: number;
};

type ProcessModelOutputParams = {
  output: Float32Array;
  outputShape: number[];
  frameW: number;
  frameH: number;
  inputSize: number;
};

export type ModelDetectionResult = {
  detections: DetectionBox[];
  status: string;
  debug: string;
};

function clamp(value: number, min: number, max: number): number {
  "worklet";
  return Math.min(Math.max(value, min), max);
}

function computeIoU(a: RawBox, b: RawBox): number {
  "worklet";
  const ax2 = a.x + a.width;
  const ay2 = a.y + a.height;
  const bx2 = b.x + b.width;
  const by2 = b.y + b.height;

  const ix1 = Math.max(a.x, b.x);
  const iy1 = Math.max(a.y, b.y);
  const ix2 = Math.min(ax2, bx2);
  const iy2 = Math.min(ay2, by2);

  const iw = Math.max(0, ix2 - ix1);
  const ih = Math.max(0, iy2 - iy1);
  const inter = iw * ih;
  const union = a.width * a.height + b.width * b.height - inter;
  return union > 0 ? inter / union : 0;
}

function nms(boxes: RawBox[], iouThreshold: number): RawBox[] {
  "worklet";
  const sorted = boxes.slice().sort((a, b) => b.score - a.score);
  const kept: RawBox[] = [];

  for (let i = 0; i < sorted.length; i++) {
    const candidate = sorted[i];
    if (candidate == null) continue;

    let overlaps = false;
    for (let j = 0; j < kept.length; j++) {
      if (computeIoU(candidate, kept[j]!) > iouThreshold) {
        overlaps = true;
        break;
      }
    }

    if (!overlaps) {
      kept.push(candidate);
    }
  }

  return kept;
}

function pushCandidate(
  candidates: RawBox[],
  candidate: RawBox,
  maxCandidates: number,
) {
  "worklet";
  if (candidates.length < maxCandidates) {
    candidates.push(candidate);
    return;
  }

  let weakestIndex = 0;
  let weakestScore = candidates[0]?.score ?? Number.POSITIVE_INFINITY;
  for (let i = 1; i < candidates.length; i++) {
    const score = candidates[i]?.score ?? Number.POSITIVE_INFINITY;
    if (score < weakestScore) {
      weakestIndex = i;
      weakestScore = score;
    }
  }

  if (candidate.score > weakestScore) {
    candidates[weakestIndex] = candidate;
  }
}

function normalizeBox(
  cx: number,
  cy: number,
  w: number,
  h: number,
  padX: number,
  padY: number,
  scaledW: number,
  scaledH: number,
): Pick<RawBox, "x" | "y" | "width" | "height"> | undefined {
  "worklet";
  if (!Number.isFinite(cx) || !Number.isFinite(cy)) return undefined;
  if (!Number.isFinite(w) || !Number.isFinite(h)) return undefined;
  if (w <= 0 || h <= 0) return undefined;

  const isNormalized = cx <= 1.5 && cy <= 1.5 && w <= 1.5 && h <= 1.5;
  const x1 = isNormalized ? cx - w / 2 : (cx - w / 2 - padX) / scaledW;
  const y1 = isNormalized ? cy - h / 2 : (cy - h / 2 - padY) / scaledH;
  const boxW = isNormalized ? w : w / scaledW;
  const boxH = isNormalized ? h : h / scaledH;

  const x = clamp(x1, 0, 1);
  const y = clamp(y1, 0, 1);
  const width = clamp(boxW, 0, 1 - x);
  const height = clamp(boxH, 0, 1 - y);

  if (width <= 0 || height <= 0) return undefined;

  return { x, y, width, height };
}

export function prepareModelInput(
  buffer: ArrayBuffer,
  inputElements: number,
): ArrayBuffer {
  "worklet";
  if (buffer.byteLength === inputElements) {
    const rawData = new Uint8Array(buffer);
    const floatBuffer = new Float32Array(inputElements);

    for (let i = 0; i < rawData.length; i++) {
      floatBuffer[i] = rawData[i]! / 255;
    }

    return floatBuffer.buffer;
  }

  if (buffer.byteLength === inputElements * 4) {
    const floatData = new Float32Array(buffer);
    let shouldNormalize = false;

    for (let i = 0; i < floatData.length; i++) {
      const value = floatData[i] ?? 0;
      if (value > 1) {
        shouldNormalize = true;
        break;
      }
    }

    if (!shouldNormalize) {
      return buffer;
    }

    const normalized = new Float32Array(floatData.length);
    for (let i = 0; i < floatData.length; i++) {
      normalized[i] = (floatData[i] ?? 0) / 255;
    }

    return normalized.buffer;
  }

  return buffer;
}

export function processModelOutput({
  output,
  outputShape,
  frameW,
  frameH,
  inputSize,
}: ProcessModelOutputParams): ModelDetectionResult | undefined {
  "worklet";
  if (outputShape.length < 3) {
    return undefined;
  }

  const scale = Math.min(inputSize / frameW, inputSize / frameH);
  const scaledW = frameW * scale;
  const scaledH = frameH * scale;
  const padX = (inputSize - scaledW) / 2;
  const padY = (inputSize - scaledH) / 2;

  const dim1 = outputShape[1] ?? 0;
  const dim2 = outputShape[2] ?? 0;
  const candidates: RawBox[] = [];
  let outputKind = "raw";
  let numClasses = 0;
  let topClass = -1;
  let topScore = -1;

  if (dim1 === 6 || dim2 === 6) {
    outputKind = "nms";
    numClasses = POKEMON_LABELS.length;
    const nmsChannelsFirst = dim1 === 6;
    const anchors = nmsChannelsFirst ? dim2 : dim1;

    for (let i = 0; i < anchors; i++) {
      const read = (channel: number): number => {
        "worklet";
        if (nmsChannelsFirst) {
          return output[channel * anchors + i] ?? 0;
        }
        return output[i * 6 + channel] ?? 0;
      };

      const x1Raw = read(0);
      const y1Raw = read(1);
      const x2Raw = read(2);
      const y2Raw = read(3);
      const score = read(4);
      const classIdx = Math.round(read(5));

      if (
        Number.isFinite(score) &&
        classIdx >= 0 &&
        classIdx < POKEMON_LABELS.length &&
        score > topScore
      ) {
        topScore = score;
        topClass = classIdx;
      }

      if (
        !Number.isFinite(score) ||
        score < CONFIDENCE_THRESHOLD ||
        classIdx < 0 ||
        classIdx >= POKEMON_LABELS.length
      ) {
        continue;
      }

      const isNormalized =
        x2Raw <= 1.5 && y2Raw <= 1.5 && x1Raw >= -0.5 && y1Raw >= -0.5;
      const x1 = isNormalized ? x1Raw : (x1Raw - padX) / scaledW;
      const y1 = isNormalized ? y1Raw : (y1Raw - padY) / scaledH;
      const x2 = isNormalized ? x2Raw : (x2Raw - padX) / scaledW;
      const y2 = isNormalized ? y2Raw : (y2Raw - padY) / scaledH;
      const x = clamp(Math.min(x1, x2), 0, 1);
      const y = clamp(Math.min(y1, y2), 0, 1);
      const width = clamp(Math.abs(x2 - x1), 0, 1 - x);
      const height = clamp(Math.abs(y2 - y1), 0, 1 - y);

      if (width <= 0 || height <= 0) continue;

      pushCandidate(
        candidates,
        { x, y, width, height, classIdx, score },
        MAX_CANDIDATES,
      );
    }
  } else {
    const channels = dim1 < dim2 ? dim1 : dim2;
    const anchors = dim1 < dim2 ? dim2 : dim1;
    const channelsFirstLayout = dim1 < dim2;
    const hasObjectness = channels === POKEMON_LABELS.length + 5;
    const classOffset = hasObjectness ? 5 : 4;
    numClasses = channels - classOffset;

    if (numClasses <= 0) {
      return {
        detections: [],
        status: "Invalid YOLO output",
        debug: "",
      };
    }

    for (let i = 0; i < anchors; i++) {
      const read = (channel: number): number => {
        "worklet";
        if (channelsFirstLayout) {
          return output[channel * anchors + i] ?? 0;
        }
        return output[i * channels + channel] ?? 0;
      };

      const cx = read(0);
      const cy = read(1);
      const w = read(2);
      const h = read(3);
      const objectness = hasObjectness ? read(4) : 1;

      let bestClass = 0;
      let bestScore = objectness * read(classOffset);
      for (let c = 1; c < numClasses; c++) {
        const score = objectness * read(classOffset + c);
        if (score > bestScore) {
          bestScore = score;
          bestClass = c;
        }
      }

      if (Number.isFinite(bestScore) && bestScore > topScore) {
        topScore = bestScore;
        topClass = bestClass;
      }

      if (!Number.isFinite(bestScore) || bestScore < CONFIDENCE_THRESHOLD) {
        continue;
      }

      const normalized = normalizeBox(
        cx,
        cy,
        w,
        h,
        padX,
        padY,
        scaledW,
        scaledH,
      );
      if (normalized == null) continue;

      pushCandidate(
        candidates,
        {
          ...normalized,
          classIdx: bestClass,
          score: bestScore,
        },
        MAX_CANDIDATES,
      );
    }
  }

  const filtered = nms(candidates, IOU_THRESHOLD);
  const visible: DetectionBox[] = [];

  for (let i = 0; i < filtered.length; i++) {
    const box = filtered[i];
    if (box == null || box.score < DISPLAY_THRESHOLD) continue;

    visible.push({
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height,
      label: POKEMON_LABELS[box.classIdx] ?? `Class ${box.classIdx}`,
      confidence: box.score,
    });
  }

  const topLabel =
    topClass >= 0 ? (POKEMON_LABELS[topClass] ?? `Class ${topClass}`) : "none";
  const topInfo =
    topClass >= 0
      ? `best ${topLabel} ${(topScore * 100).toFixed(1)}%`
      : "no valid scores";
  const classWarning =
    outputKind === "raw" && numClasses !== POKEMON_LABELS.length
      ? `model classes=${numClasses} labels=${POKEMON_LABELS.length} | `
      : "";
  const debug =
    classWarning +
    `${outputKind} | ${candidates.length} candidates | ${topInfo}` +
    (visible.length > 0
      ? ` | showing ${visible.length}`
      : ` | none >= ${DISPLAY_THRESHOLD * 100}%`);

  const status =
    visible.length > 0
      ? `${visible.length} Pokémon detected`
      : "Looking for Pokémon...";

  return {
    detections: visible,
    status,
    debug,
  };
}
