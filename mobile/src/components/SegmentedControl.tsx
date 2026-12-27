import { Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface SegmentedControlProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

/** 2–5 mutually exclusive choices side by side, e.g. Week / Month / Year. */
export function SegmentedControl({ label, options, value, onChange }: SegmentedControlProps) {
  const th = useTheme();
  const c = th.color;
  const r = Math.min(th.buttonRadius, 20);
  return (
    <View role="radiogroup" aria-label={label} style={{ flexDirection: "row", backgroundColor: c.subtle, borderWidth: 1, borderColor: c.border, borderRadius: r, padding: 2 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable key={o.value} role="radio" aria-checked={on} onPress={() => onChange(o.value)}
            style={{ flex: 1, minHeight: 36, borderRadius: Math.max(r - 2, 0), alignItems: "center", justifyContent: "center", backgroundColor: on ? c.surface : "transparent", ...(on ? { shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 1 } : {}) }}>
            <Text style={{ color: on ? c.text : c.muted, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.base }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
