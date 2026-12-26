import { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  label: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

/** Field that opens a bottom sheet of choices (the native mobile pattern). */
export function Select({ label, options, value, onChange, placeholder = "Choose…" }: SelectProps) {
  const th = useTheme();
  const c = th.color;
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value);
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>
      <Pressable
        role="button"
        aria-label={`${label}: ${current?.label ?? "not chosen"}`}
        accessibilityHint="Opens a list of choices"
        onPress={() => setOpen(true)}
        style={{ height: touch.md, borderRadius: 8, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
      >
        <Text style={{ color: current ? c.text : c.muted, fontFamily: th.font.body, ...t.fontSize.md }}>{current?.label ?? placeholder}</Text>
        <Text style={{ color: c.muted, fontSize: 12 }} accessible={false}>▼</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable accessibilityLabel="Close list" onPress={() => setOpen(false)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }} />
        <View style={{ backgroundColor: c.surface, borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 24, maxHeight: "60%" }}>
          <Text accessibilityRole="header" style={{ color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.lg, padding: 20 }}>{label}</Text>
          <ScrollView>
            {options.map((o) => {
              const selected = o.value === value;
              return (
                <Pressable
                  key={o.value}
                  role="radio"
                  aria-checked={selected}
                  onPress={() => { onChange?.(o.value); setOpen(false); }}
                  style={({ pressed }) => ({ minHeight: touch.md, paddingHorizontal: 20, justifyContent: "space-between", alignItems: "center", flexDirection: "row", backgroundColor: pressed ? c.hover : "transparent" })}
                >
                  <Text style={{ color: c.text, fontFamily: th.font.body, ...t.fontSize.md }}>{o.label}</Text>
                  {selected && <Text style={{ color: c.accent, fontWeight: "700" }}>✓</Text>}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
