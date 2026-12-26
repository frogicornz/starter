import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  value?: string;
  onChange?: (id: string) => void;
}

/** Segmented tabs, announced as a tab list with the selected tab. */
export function Tabs({ items, defaultValue, value, onChange }: TabsProps) {
  const th = useTheme();
  const c = th.color;
  const [inner, setInner] = useState(defaultValue ?? items[0]?.id);
  const active = value ?? inner;
  const select = (id: string) => { if (value === undefined) setInner(id); onChange?.(id); };
  return (
    <View>
      <View role="tablist" style={{ flexDirection: "row", gap: 4, padding: 4, borderRadius: 10, borderWidth: 1, borderColor: c.border, backgroundColor: c.subtle }}>
        {items.map((it) => {
          const on = it.id === active;
          return (
            <Pressable
              key={it.id}
              role="tab"
              aria-selected={on}
              onPress={() => select(it.id)}
              style={{ flex: 1, minHeight: 36, borderRadius: 7, alignItems: "center", justifyContent: "center", backgroundColor: on ? c.surface : "transparent", ...(on ? th.shadow.sm : {}) }}
            >
              <Text style={{ color: on ? c.text : c.muted, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{it.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ marginTop: 16 }}>{items.find((it) => it.id === active)?.content}</View>
    </View>
  );
}
