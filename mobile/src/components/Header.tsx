import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface HeaderProps {
  title: string;
  /** Label of the screen you came from, e.g. "Invoices". Shows a back button when set. */
  backLabel?: string;
  onBack?: () => void;
  /** Right side, e.g. a Menu or a small Button. */
  action?: ReactNode;
  /** Extra top space for the phone's status bar (use useSafeAreaInsets().top). */
  topInset?: number;
}

/** Top bar with a back button: the phone version of breadcrumbs. */
export function Header({ title, backLabel, onBack, action, topInset = 0 }: HeaderProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <View style={{ paddingTop: topInset, backgroundColor: c.bg, borderBottomWidth: 1, borderBottomColor: c.border }}>
      <View style={{ minHeight: 52, flexDirection: "row", alignItems: "center", paddingHorizontal: 4, gap: 4 }}>
        <View style={{ flex: 1, alignItems: "flex-start" }}>
          {backLabel && (
            <Pressable role="button" aria-label={`Back to ${backLabel}`} onPress={onBack} hitSlop={6}
              style={({ pressed }) => ({ minHeight: touch.md, flexDirection: "row", alignItems: "center", paddingHorizontal: 8, opacity: pressed ? 0.6 : 1 })}>
              <Text style={{ color: c.accent, fontSize: 24, lineHeight: 26, marginRight: 2 }}>‹</Text>
              <Text numberOfLines={1} style={{ color: c.accent, fontFamily: th.font.body, ...t.fontSize.md, maxWidth: 110 }}>{backLabel}</Text>
            </Pressable>
          )}
        </View>
        <Text role="heading" numberOfLines={1} style={{ flexShrink: 1, color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.md, textAlign: "center" }}>{title}</Text>
        <View style={{ flex: 1, alignItems: "flex-end", paddingRight: 4 }}>{action ? <View>{action}</View> : null}</View>
      </View>
    </View>
  );
}
