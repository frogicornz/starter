import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface TableRow {
  id: string;
  title: string;
  subtitle?: string;
  value?: string;
  trailing?: ReactNode;
}

export interface TableProps {
  rows: TableRow[];
  onPressRow?: (id: string) => void;
  emptyText?: string;
}

/**
 * Phone screens are too narrow for real columns, so the mobile table is a
 * list: title and subtitle on the left, value and status on the right.
 */
export function Table({ rows, onPressRow, emptyText = "Nothing here yet." }: TableProps) {
  const th = useTheme();
  const c = th.color;
  if (rows.length === 0) {
    return <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.base, textAlign: "center", padding: 32 }}>{emptyText}</Text>;
  }
  return (
    <View accessibilityRole="list" style={{ backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, borderRadius: th.cardRadius, overflow: "hidden" }}>
      {rows.map((r, i) => (
        <Pressable
          key={r.id}
          disabled={!onPressRow}
          accessibilityRole={onPressRow ? "button" : undefined}
          accessibilityLabel={[r.title, r.subtitle, r.value].filter(Boolean).join(", ")}
          onPress={() => onPressRow?.(r.id)}
          style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 12, minHeight: 60, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: i < rows.length - 1 ? 1 : 0, borderBottomColor: c.border, backgroundColor: pressed ? c.hover : "transparent" })}
        >
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text numberOfLines={1} style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.md }}>{r.title}</Text>
            {r.subtitle && <Text numberOfLines={1} style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{r.subtitle}</Text>}
          </View>
          <View style={{ alignItems: "flex-end", gap: 4 }}>
            {r.value && <Text style={{ color: c.text, fontFamily: th.font.mono, fontVariant: ["tabular-nums"], ...t.fontSize.md }}>{r.value}</Text>}
            {r.trailing}
          </View>
        </Pressable>
      ))}
    </View>
  );
}
