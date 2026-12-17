import theme from "@Style/theme";
import { type ReactNode, useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Path, Polygon } from "react-native-svg";

import {
  arcPath,
  BUTTON_RADIUS,
  CENTER,
  MIDDLE_RADIUS,
  OUTER_RADIUS,
  RING_SIZE,
  STARS,
  starPoints,
} from "./geometry";
import styles from "./styles";

export type ScannerPhase = "searching" | "locking" | "caught";

type ScannerRingsProps = {
  phase: ScannerPhase;
  progress?: number;
  onCaught?: () => void;
};

const OUTER_DEG_PER_MS = 360 / 6000;
const MIDDLE_DEG_PER_MS = 360 / 3000;
const MAX_LOCK_SPEED = 6;
const SNAP_DURATION = 450;
const CLOSE_DELAY = 300;
const STARS_DELAY = 600;
export const CATCH_DURATION = 1500;

const RED = theme.color.brand.red;
const WHITE = theme.color.text.inverse;
const YELLOW = theme.color.brand.yellow;

function Ring({ children }: { children: ReactNode }) {
  return (
    <Svg width={RING_SIZE} height={RING_SIZE} fill="none">
      {children}
    </Svg>
  );
}

export default function ScannerRings({
  phase,
  progress = 0,
  onCaught,
}: ScannerRingsProps) {
  const outerAngle = useSharedValue(0);
  const middleAngle = useSharedValue(0);
  const speed = useSharedValue(1);
  const targetSpeed = useSharedValue(1);
  const spinOpacity = useSharedValue(1);
  const closedOpacity = useSharedValue(0);
  const isSpinning = useSharedValue(true);

  useFrameCallback((frame) => {
    if (!isSpinning.get()) return;
    const dt = frame.timeSincePreviousFrame ?? 16;
    const current = speed.get();
    speed.set(current + (targetSpeed.get() - current) * Math.min(1, dt / 250));
    outerAngle.set(
      (outerAngle.get() + dt * OUTER_DEG_PER_MS * speed.get()) % 360,
    );
    middleAngle.set(
      (middleAngle.get() - dt * MIDDLE_DEG_PER_MS * speed.get()) % 360,
    );
  });

  useEffect(() => {
    targetSpeed.set(
      phase === "locking" ? 1 + progress * (MAX_LOCK_SPEED - 1) : 1,
    );
  }, [phase, progress, targetSpeed]);

  useEffect(() => {
    if (phase !== "caught") return;

    isSpinning.set(false);
    const easing = Easing.out(Easing.cubic);
    outerAngle.set(withTiming(360, { duration: SNAP_DURATION, easing }));
    spinOpacity.set(withDelay(CLOSE_DELAY, withTiming(0, { duration: 250 })));
    closedOpacity.set(withDelay(CLOSE_DELAY, withTiming(1, { duration: 250 })));

    const timer = setTimeout(() => onCaught?.(), CATCH_DURATION);
    return () => clearTimeout(timer);
  }, [closedOpacity, isSpinning, onCaught, outerAngle, phase, spinOpacity]);

  const outerStyle = useAnimatedStyle(() => ({
    opacity: spinOpacity.get(),
    transform: [{ rotate: `${outerAngle.get()}deg` }],
  }));
  const middleStyle = useAnimatedStyle(() => ({
    opacity: spinOpacity.get(),
    transform: [{ rotate: `${middleAngle.get()}deg` }],
  }));
  const closedStyle = useAnimatedStyle(() => ({
    opacity: closedOpacity.get(),
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      <Animated.View style={[styles.layer, outerStyle]}>
        <Ring>
          <Path
            d={arcPath(OUTER_RADIUS, 290, 70)}
            stroke={RED}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <Path
            d={arcPath(OUTER_RADIUS, 110, 250)}
            stroke={WHITE}
            strokeOpacity={0.9}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </Ring>
      </Animated.View>

      <Animated.View style={[styles.layer, middleStyle]}>
        <Ring>
          <Path
            d={arcPath(MIDDLE_RADIUS, 0, 100)}
            stroke={WHITE}
            strokeOpacity={0.7}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <Path
            d={arcPath(MIDDLE_RADIUS, 180, 280)}
            stroke={WHITE}
            strokeOpacity={0.7}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </Ring>
      </Animated.View>

      <Animated.View style={[styles.layer, closedStyle]}>
        <Ring>
          <Path
            d={arcPath(OUTER_RADIUS, 270, 90)}
            stroke={RED}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <Path
            d={arcPath(OUTER_RADIUS, 90, 270)}
            stroke={WHITE}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <Path
            d={`M${CENTER - OUTER_RADIUS} ${CENTER}H${CENTER - BUTTON_RADIUS - 6}M${CENTER + BUTTON_RADIUS + 6} ${CENTER}H${CENTER + OUTER_RADIUS}`}
            stroke={WHITE}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </Ring>
      </Animated.View>

      <View style={styles.layer}>
        <Ring>
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={BUTTON_RADIUS}
            stroke={WHITE}
            strokeWidth={4}
          />
          <Circle cx={CENTER} cy={CENTER} r={9} fill={RED} />
        </Ring>
      </View>

      {STARS.map((star) => (
        <CatchStar key={star.angle} star={star} play={phase === "caught"} />
      ))}
    </View>
  );
}

type CatchStarProps = {
  star: (typeof STARS)[number];
  play: boolean;
};

function CatchStar({ star, play }: CatchStarProps) {
  const scale = useSharedValue(0);

  useEffect(() => {
    if (!play) return;
    scale.set(
      withDelay(
        STARS_DELAY + star.delay,
        withSequence(
          withTiming(1.25, { duration: 160, easing: Easing.out(Easing.cubic) }),
          withTiming(1, { duration: 120 }),
        ),
      ),
    );
  }, [play, scale, star.delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: scale.get() > 0 ? 1 : 0,
    transform: [{ scale: scale.get() }, { rotate: `${star.tilt}deg` }],
  }));

  return (
    <Animated.View
      style={[
        styles.star,
        {
          left: star.left,
          top: star.top,
          width: star.size,
          height: star.size,
        },
        animatedStyle,
      ]}
    >
      <Svg width={star.size} height={star.size} fill="none">
        <Polygon
          points={starPoints(star.size)}
          stroke={YELLOW}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
  );
}
