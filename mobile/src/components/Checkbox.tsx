import { Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface CheckboxProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

/** Whole row is tappable (44pt+), announced as a checkbox with its state. */
export function Checkbox({ label, description, checked, onChange, disabled }: CheckboxProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <Pressable
      role="checkbox"
      aria-checked={checked}
      aria-disabled={!!disabled}
      aria-label={label}
      accessibilityHint={description}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={{ flexDirection: "row", gap: 12, minHeight: 44, alignItems: "flex-start", paddingVertical: 4, opacity: disabled ? 0.5 : 1 }}
    >
      <View style={{ width: 22, height: 22, marginTop: 1, borderRadius: 5, borderWidth: 1.5, borderColor: checked ? c.accent : c.border, backgroundColor: checked ? c.accent : c.surface, alignItems: "center", justifyContent: "center" }}>
        {checked && <Text style={{ color: c.onAccent, fontSize: 14, lineHeight: 16, fontWeight: "700" }}>✓</Text>}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.md }}>{label}</Text>
        {description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{description}</Text>}
      </View>
    </Pressable>
  );
}
