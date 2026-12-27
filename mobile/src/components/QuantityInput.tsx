import { Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface QuantityInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  hideLabel?: boolean;
}

/** − 1 + control with big tap targets. Screen readers can swipe up/down to change it. */
export function QuantityInput({ label, value, onChange, min = 0, max = 9999, step = 1, hideLabel }: QuantityInputProps) {
  const th = useTheme();
  const c = th.color;
  const set = (n: number) => onChange(Math.min(max, Math.max(min, n)));
  const btn = (txt: string, a11y: string, to: number, off: boolean) => (
    <Pressable role="button" aria-label={a11y} aria-disabled={off} disabled={off} onPress={() => set(to)}
      style={({ pressed }) => ({ width: touch.md, height: touch.md, alignItems: "center", justifyContent: "center", backgroundColor: pressed ? c.hover : "transparent", opacity: off ? 0.35 : 1 })}>
      <Text style={{ color: c.text, fontSize: 20, lineHeight: 22 }}>{txt}</Text>
    </Pressable>
  );
  return (
    <View style={{ gap: 6 }}>
      {!hideLabel && <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>}
      <View style={{ flexDirection: "row", alignSelf: "flex-start", alignItems: "center", borderWidth: 1, borderColor: c.border, borderRadius: 8, backgroundColor: c.surface, overflow: "hidden" }}>
        {btn("−", `Decrease ${label}`, value - step, value <= min)}
        <View
          accessible
          role="spinbutton"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
          onAccessibilityAction={(e) => set(e.nativeEvent.actionName === "increment" ? value + step : value - step)}
          style={{ minWidth: 48, height: touch.md, alignItems: "center", justifyContent: "center", borderLeftWidth: 1, borderRightWidth: 1, borderColor: c.border }}
        >
          <Text style={{ color: c.text, fontFamily: th.font.mono, ...t.fontSize.md }}>{value}</Text>
        </View>
        {btn("+", `Increase ${label}`, value + step, value >= max)}
      </View>
    </View>
  );
}
