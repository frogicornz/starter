import { useState } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface InputProps extends Omit<TextInputProps, "style"> {
  label: string;
  hint?: string;
  error?: string;
}

/** Labeled text field. The label is also passed to screen readers. */
export function Input({ label, hint, error, onFocus, onBlur, ...rest }: InputProps) {
  const th = useTheme();
  const c = th.color;
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error ?? hint}
        placeholderTextColor={c.muted}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        style={{
          height: touch.md,
          borderRadius: 8,
          borderWidth: focused ? 2 : 1,
          borderColor: error ? c.danger : focused ? c.accent : c.border,
          paddingHorizontal: focused ? 11 : 12,
          backgroundColor: c.surface,
          color: c.text,
          fontFamily: th.font.body,
          ...t.fontSize.md,
        }}
        {...rest}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={{ color: c.danger, fontFamily: th.font.body, ...t.fontSize.sm }}>{error}</Text>
      ) : hint ? (
        <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{hint}</Text>
      ) : null}
    </View>
  );
}
