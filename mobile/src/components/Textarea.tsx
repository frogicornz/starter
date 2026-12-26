import { useState } from "react";
import { Text, TextInput, View, type TextInputProps } from "react-native";
import { t, useTheme } from "../theme";

export interface TextareaProps extends Omit<TextInputProps, "style" | "multiline"> {
  label: string;
  hint?: string;
  error?: string;
  /** Shows "120 / 500" and stops typing at the limit. */
  maxLength?: number;
  minLines?: number;
}

/** Multi-line text field, e.g. invoice notes. */
export function Textarea({ label, hint, error, maxLength, minLines = 4, value, defaultValue, onChangeText, onFocus, onBlur, ...rest }: TextareaProps) {
  const th = useTheme();
  const c = th.color;
  const [focused, setFocused] = useState(false);
  const [count, setCount] = useState(String(value ?? defaultValue ?? "").length);
  const lh = t.fontSize.md.lineHeight;
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>
      <TextInput
        multiline
        aria-label={label}
        accessibilityHint={error ?? hint}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        placeholderTextColor={c.muted}
        textAlignVertical="top"
        onChangeText={(v) => { setCount(v.length); onChangeText?.(v); }}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        style={{ minHeight: lh * minLines + 20, borderRadius: 8, borderWidth: 1, borderColor: error ? c.danger : focused ? c.accent : c.border, backgroundColor: c.surface, paddingHorizontal: 12, paddingVertical: 10, color: c.text, fontFamily: th.font.body, ...t.fontSize.md, outlineStyle: "none" } as never}
        {...rest}
      />
      <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
        <Text style={{ flex: 1, color: error ? c.danger : c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{error ?? hint ?? ""}</Text>
        {maxLength != null && <Text style={{ color: c.muted, fontFamily: th.font.mono, ...t.fontSize.sm }}>{count} / {maxLength}</Text>}
      </View>
    </View>
  );
}
