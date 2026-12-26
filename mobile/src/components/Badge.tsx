import { Text, View } from "react-native";
import { t, useTheme } from "../theme";

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info" | "accent";

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  dot?: boolean;
}

/** Small status label. The words carry the meaning; color only reinforces it. */
export function Badge({ label, tone = "neutral", dot = true }: BadgeProps) {
  const th = useTheme();
  const c = th.color;
  const dotColor = { neutral: c.muted, success: c.success, warning: c.warning, danger: c.danger, info: c.info, accent: c.accent }[tone];
  const textColor = tone === "accent" ? c.text : tone === "neutral" ? c.muted : dotColor;
  return (
    <View accessible accessibilityLabel={label} style={{ flexDirection: "row", alignItems: "center", alignSelf: "flex-start", gap: 6, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, borderWidth: 1, borderColor: c.border, backgroundColor: c.subtle }}>
      {dot && <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: dotColor }} />}
      <Text style={{ color: textColor, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.xs }}>{label}</Text>
    </View>
  );
}
