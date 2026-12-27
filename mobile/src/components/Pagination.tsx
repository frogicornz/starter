import { Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

/** Phone-sized pager: Previous, "Page 2 of 5", Next. Big enough to tap. */
export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  const th = useTheme();
  const c = th.color;
  if (pageCount <= 1) return null;
  const btn = (label: string, a11y: string, to: number, off: boolean) => (
    <Pressable
      role="button"
      aria-label={a11y}
      aria-disabled={off}
      disabled={off}
      onPress={() => onChange(to)}
      style={({ pressed }) => ({ height: touch.md, paddingHorizontal: 14, borderRadius: th.buttonRadius, borderWidth: 1, borderColor: c.border, backgroundColor: pressed ? c.hover : c.surface, justifyContent: "center", opacity: off ? 0.4 : 1 })}
    >
      <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.base }}>{label}</Text>
    </Pressable>
  );
  return (
    <View role="navigation" style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      {btn("‹ Previous", "Previous page", page - 1, page <= 1)}
      <Text aria-live="polite" style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>Page {page} of {pageCount}</Text>
      {btn("Next ›", "Next page", page + 1, page >= pageCount)}
    </View>
  );
}
