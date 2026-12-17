import { type TensorflowModelDelegate } from "react-native-fast-tflite";
import { useSharedValue } from "react-native-reanimated";
import {
  useCameraDevice,
  useCameraPermission,
  useFrameOutput,
} from "react-native-vision-camera";
import { useResizer } from "react-native-vision-camera-resizer";
import { runOnJS } from "react-native-worklets";

import {
  DISPLAY_THRESHOLD,
  INFERENCE_INTERVAL_MS,
  LOCK_STREAK,
  prepareModelInput,
  processModelOutput,
  type DetectionBox,
} from "@Services/recognition/recognitionService";
import pokedexModel from "@Assets/model/pokedex.tflite";
import { useBundledTfliteModel } from "@Hooks/useBundledTfliteModel";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type RecognitionLock = {
  label: string;
  confidence: number;
  count: number;
};

type UsePokemonRecognitionOptions = {
  onLocked?: (label: string) => void;
};

export function usePokemonRecognition({
  onLocked,
}: UsePokemonRecognitionOptions = {}) {
  const { hasPermission, requestPermission, canRequestPermission } =
    useCameraPermission();
  const device = useCameraDevice("back");
  const delegates = useMemo<TensorflowModelDelegate[]>(() => [], []);

  const plugin = useBundledTfliteModel(pokedexModel, delegates);
  const model = plugin.state === "loaded" ? plugin.model : undefined;

  const inputShape = model?.inputs[0]?.shape ?? [1, 640, 640, 3];
  const outputShape = model?.outputs[0]?.shape ?? [1, 9, 8400];
  const inputSize = inputShape[1] ?? 640;
  const inputElements = inputShape.reduce((total, dim) => total * dim, 1);

  const modelInfo =
    model == null
      ? ""
      : `YOLO in [${inputShape.join(",")}] -> out [${outputShape.join(",")}]`;

  const [detections, setDetections] = useState<DetectionBox[]>([]);
  const [statusText, setStatusText] = useState("Looking for Pokémon...");
  const [debugInfo, setDebugInfo] = useState("");
  const [lock, setLock] = useState<RecognitionLock | null>(null);
  const streakRef = useRef<{ label: string; count: number } | null>(null);
  const isLockedRef = useRef(false);
  const lastInferenceAt = useSharedValue(0);

  const { resizer } = useResizer({
    width: inputSize,
    height: inputSize,
    channelOrder: "rgb",
    dataType: "float32",
    scaleMode: "contain",
    pixelLayout: "interleaved",
  });

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  const updateDetections = useCallback(
    (items: DetectionBox[], status: string, debug = "") => {
      setDetections(items);
      setStatusText(status);
      setDebugInfo(debug);
      if (isLockedRef.current) return;

      const best = items.reduce<DetectionBox | null>(
        (top, item) =>
          item.confidence >= DISPLAY_THRESHOLD &&
          (top == null || item.confidence > top.confidence)
            ? item
            : top,
        null,
      );
      if (best == null) {
        streakRef.current = null;
        setLock(null);
        return;
      }

      const previous = streakRef.current;
      const count = previous?.label === best.label ? previous.count + 1 : 1;
      streakRef.current = { label: best.label, count };
      setLock({ label: best.label, confidence: best.confidence, count });

      if (count >= LOCK_STREAK) {
        isLockedRef.current = true;
        onLocked?.(best.label);
      }
    },
    [onLocked],
  );

  const frameOutput = useFrameOutput({
    pixelFormat: "yuv",
    dropFramesWhileBusy: true,
    onFrame(frame) {
      "worklet";
      if (model == null || resizer == null) {
        frame.dispose();
        return;
      }

      const now = Date.now();
      if (now - lastInferenceAt.value < INFERENCE_INTERVAL_MS) {
        frame.dispose();
        return;
      }
      lastInferenceAt.value = now;

      try {
        const resized = resizer.resize(frame);
        try {
          const buffer = resized.getPixelBuffer();
          const inputBuffer = prepareModelInput(buffer, inputElements);
          const outputs = model.runSync([inputBuffer]);
          const output = new Float32Array(outputs[0]);
          const result = processModelOutput({
            output,
            outputShape,
            frameW: frame.width,
            frameH: frame.height,
            inputSize,
          });

          if (result == null) {
            runOnJS(updateDetections)([], "Invalid output format", modelInfo);
            return;
          }

          const debug =
            result.debug.length > 0
              ? result.debug
              : `${result.status} | ${modelInfo}`;
          runOnJS(updateDetections)(
            result.detections,
            result.status,
            result.status === "Invalid YOLO output" ? modelInfo : debug,
          );
        } finally {
          resized.dispose();
        }
      } catch (error) {
        runOnJS(updateDetections)(
          [],
          "Inference error",
          `${modelInfo} | ${String(error)}`,
        );
      } finally {
        frame.dispose();
      }
    },
  });

  return {
    canRequestPermission,
    debugInfo,
    detections,
    device,
    frameOutput,
    hasPermission,
    lock,
    modelInfo,
    plugin,
    requestPermission,
    statusText,
  };
}
