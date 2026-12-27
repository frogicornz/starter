import { Pressable, Switch as RNSwitch, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface SwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  /** Hide the visible label (e.g. inside a SettingsRow that already shows it). It is still read aloud. */
  hideLabel?: boolean;
}

/** On/off setting that takes effect right away. Uses the phone's own switch, themed. The whole row is tappable. */
export function Switch({ label, description, checked, onChange, disabled, hideLabel }: SwitchProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <Pressable
      role="switch"
      aria-checked={checked}
      aria-disabled={!!disabled}
      aria-label={label}
      accessibilityHint={description}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      style={{ flexDirection: "row", alignItems: "center", gap: 12, minHeight: 44, opacity: disabled ? 0.5 : 1 }}
    >
      {!hideLabel && (
        <View style={{ flex: 1 }}>
          <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.md }}>{label}</Text>
          {description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{description}</Text>}
        </View>
      )}
      <View accessible={false} importantForAccessibility="no-hide-descendants" aria-hidden pointerEvents="none">
        <RNSwitch
          value={checked}
          disabled={disabled}
          trackColor={{ false: c.border, true: c.accent }}
          thumbColor={checked ? c.onAccent : c.surface}
          ios_backgroundColor={c.border}
          {...({ activeThumbColor: c.onAccent } as object)}
        />
      </View>
    </Pressable>
  );
}
