import { useState } from "react";
import { Pressable, Text, TextInput, View, type TextInputProps } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface SearchFieldProps extends Omit<TextInputProps, "style" | "value" | "onChangeText"> {
  /** Read by screen readers. */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
}

/** Search box with an icon and a clear button. */
export function SearchField({ label, value, onValueChange, placeholder = "Search", onFocus, onBlur, ...rest }: SearchFieldProps) {
  const th = useTheme();
  const c = th.color;
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ height: touch.md, borderRadius: 8, borderWidth: 1, borderColor: focused ? c.accent : c.border, backgroundColor: c.surface, flexDirection: "row", alignItems: "center", paddingLeft: 12 }}>
      <Text accessible={false} style={{ color: c.muted, fontSize: 15, marginRight: 8 }}>⌕</Text>
      <TextInput
        aria-label={label}
        value={value}
        onChangeText={onValueChange}
        placeholder={placeholder}
        placeholderTextColor={c.muted}
        returnKeyType="search"
        autoCorrect={false}
        onFocus={(e) => { setFocused(true); onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); onBlur?.(e); }}
        style={{ flex: 1, minWidth: 0, width: 0, height: "100%", color: c.text, fontFamily: th.font.body, ...t.fontSize.md, outlineStyle: "none" } as never}
        {...rest}
      />
      {!!value && (
        <Pressable role="button" aria-label="Clear search" onPress={() => onValueChange("")} hitSlop={6}
          style={({ pressed }) => ({ width: touch.md, height: touch.md, alignItems: "center", justifyContent: "center", opacity: pressed ? 0.6 : 1 })}>
          <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: c.muted, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: c.surface, fontSize: 12, lineHeight: 14, fontWeight: "700" }}>✕</Text>
          </View>
        </Pressable>
      )}
    </View>
  );
}
