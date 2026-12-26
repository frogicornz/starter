import { useEffect, useRef } from "react";
import { AccessibilityInfo, Animated, Platform, View, type DimensionValue } from "react-native";
import { useTheme } from "../theme";

export interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  circle?: boolean;
}

/** A grey placeholder shape shown while content loads. Pulses unless the phone's "Reduce motion" is on. */
export function Skeleton({ width = "100%", height = 14, circle }: SkeletonProps) {
  const th = useTheme();
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce || !live) return;
      loop = Animated.loop(Animated.sequence([
        Animated.timing(pulse, { toValue: 0.45, duration: 700, useNativeDriver: Platform.OS !== "web" }),
        Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: Platform.OS !== "web" }),
      ]));
      loop.start();
    });
    return () => { live = false; loop?.stop(); };
  }, [pulse]);
  return (
    <Animated.View aria-hidden style={{ width: circle ? height : width, height, borderRadius: circle ? height / 2 : 6, backgroundColor: th.color.border, opacity: pulse }} />
  );
}

/** Ready-made loading placeholder for a list of rows. Announced as "Loading" once. */
export function SkeletonList({ rows = 4, label = "Loading" }: { rows?: number; label?: string }) {
  const th = useTheme();
  const widths: DimensionValue[] = ["55%", "70%", "45%", "62%"];
  return (
    <View role="progressbar" aria-label={label} aria-busy>
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: th.color.border }}>
          <Skeleton circle height={40} />
          <View style={{ flex: 1, gap: 8 }}>
            <Skeleton width={widths[i % 4]} height={13} />
            <Skeleton width="35%" height={11} />
          </View>
        </View>
      ))}
    </View>
  );
}
