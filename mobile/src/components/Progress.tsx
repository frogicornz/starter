import { Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface ProgressProps {
  label: string;
  value: number;
  max?: number;
  /** Text on the right, e.g. "$3,400 of $5,000". Defaults to a percentage. */
  valueText?: string;
  tone?: "accent" | "success" | "warning" | "danger";
}

/** Progress toward a goal or through a task. */
export function Progress({ label, value, max = 100, valueText, tone = "accent" }: ProgressProps) {
  const th = useTheme();
  const c = th.color;
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const text = valueText ?? `${Math.round(pct)}%`;
  return (
    <View
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={text}
      style={{ gap: 6 }}
    >
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
        <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>
        <Text style={{ color: c.muted, fontFamily: th.font.mono, ...t.fontSize.sm, fontVariant: ["tabular-nums"] }}>{text}</Text>
      </View>
      <View style={{ height: 8, borderRadius: 4, backgroundColor: c.subtle, overflow: "hidden" }}>
        <View style={{ width: `${pct}%`, height: "100%", borderRadius: 4, backgroundColor: c[tone] }} />
      </View>
    </View>
  );
}
