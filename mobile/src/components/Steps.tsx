import { Text, View } from "react-native";
import { t, useTheme } from "../theme";

/** Progress through a multi-step flow. On phones only the current step's name shows, plus "Step 2 of 3". */
export function Steps({ steps, current }: { steps: string[]; current: number }) {
  const th = useTheme();
  const c = th.color;
  return (
    <View role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1} aria-valuetext={`Step ${current + 1} of ${steps.length}: ${steps[current]}`} style={{ gap: 8 }}>
      <View style={{ flexDirection: "row", gap: 6 }}>
        {steps.map((s, i) => <View key={s} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i <= current ? c.accent : c.border }} />)}
      </View>
      <Text style={{ fontFamily: th.font.body, ...t.fontSize.sm }}>
        <Text style={{ color: c.muted }}>Step {current + 1} of {steps.length} · </Text>
        <Text style={{ color: c.text, fontWeight: t.fontWeight.semibold }}>{steps[current]}</Text>
      </Text>
    </View>
  );
}
