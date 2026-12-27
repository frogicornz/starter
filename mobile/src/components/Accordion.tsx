import { useState } from "react";
import { LayoutAnimation, Platform, Pressable, Text, UIManager, View } from "react-native";
import { t, useTheme } from "../theme";

if (Platform.OS === "android") UIManager.setLayoutAnimationEnabledExperimental?.(true);

export interface AccordionItem {
  title: string;
  content: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpen?: number[];
}

/** Sections that open and close, e.g. FAQs. */
export function Accordion({ items, multiple, defaultOpen = [] }: AccordionProps) {
  const th = useTheme();
  const c = th.color;
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const toggle = (i: number) => {
    if (Platform.OS !== "web") LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));
  };
  return (
    <View style={{ borderWidth: 1, borderColor: c.border, borderRadius: th.cardRadius, backgroundColor: c.surface, overflow: "hidden" }}>
      {items.map((it, i) => {
        const on = open.includes(i);
        return (
          <View key={it.title} style={{ borderTopWidth: i ? 1 : 0, borderTopColor: c.border }}>
            <Pressable role="button" aria-expanded={on} onPress={() => toggle(i)}
              style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 16, paddingVertical: 12, flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: pressed ? c.hover : "transparent" })}>
              <Text style={{ flex: 1, color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.md }}>{it.title}</Text>
              <Text accessible={false} style={{ color: c.muted, fontSize: 14, transform: [{ rotate: on ? "180deg" : "0deg" }] }}>▾</Text>
            </Pressable>
            {on && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.base, paddingHorizontal: 16, paddingBottom: 14 }}>{it.content}</Text>}
          </View>
        );
      })}
    </View>
  );
}
