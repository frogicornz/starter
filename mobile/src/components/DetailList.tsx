import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface Detail {
  label: string;
  value: string | number;
  numeric?: boolean;
  strong?: boolean;
}

/** Label and value rows, e.g. an invoice summary. Each row is read as one item. */
export function DetailList({ items }: { items: Detail[] }): ReactNode {
  const th = useTheme();
  const c = th.color;
  return (
    <View>
      {items.map((d, i) => (
        <View key={d.label} accessible aria-label={`${d.label}: ${d.value}`} style={{ flexDirection: "row", justifyContent: "space-between", gap: 16, paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: c.border }}>
          <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.md }}>{d.label}</Text>
          <Text style={{ flexShrink: 1, textAlign: "right", color: c.text, fontFamily: d.numeric ? th.font.mono : th.font.body, fontWeight: d.strong ? t.fontWeight.semibold : t.fontWeight.regular, ...t.fontSize.md }}>{d.value}</Text>
        </View>
      ))}
    </View>
  );
}
