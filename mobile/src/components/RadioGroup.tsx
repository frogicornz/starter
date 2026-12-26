import { Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  /** "cards" shows each option as a bordered box. */
  variant?: "list" | "cards";
}

/** Pick exactly one option. Each whole row is tappable. */
export function RadioGroup({ label, options, value, onChange, variant = "list" }: RadioGroupProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <View role="radiogroup" aria-label={label} style={{ gap: 8 }}>
      <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            role="radio"
            aria-checked={on}
            aria-disabled={!!o.disabled}
            aria-label={o.label}
            accessibilityHint={o.description}
            disabled={o.disabled}
            onPress={() => onChange(o.value)}
            style={({ pressed }) => ({
              flexDirection: "row", gap: 12, alignItems: "flex-start", minHeight: 44, opacity: o.disabled ? 0.45 : 1,
              ...(variant === "cards"
                ? { borderWidth: 1, borderColor: on ? c.accent : c.border, backgroundColor: on ? c.subtle : pressed ? c.hover : c.surface, borderRadius: th.cardRadius, padding: 14 }
                : { paddingVertical: 4 }),
            })}
          >
            <View style={{ width: 22, height: 22, marginTop: 1, borderRadius: 11, borderWidth: 1.5, borderColor: on ? c.accent : c.border, backgroundColor: c.surface, alignItems: "center", justifyContent: "center" }}>
              {on && <View style={{ width: 11, height: 11, borderRadius: 6, backgroundColor: c.accent }} />}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.md }}>{o.label}</Text>
              {o.description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{o.description}</Text>}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
