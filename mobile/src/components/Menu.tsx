import { useState, type ReactNode } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface MenuItem {
  label: string;
  onSelect: () => void;
  tone?: "default" | "danger";
  disabled?: boolean;
}

export interface MenuProps {
  /** Accessible name of the trigger, e.g. "Actions for Harbor Bakery". */
  label: string;
  items: MenuItem[];
  /** Title shown at the top of the sheet. */
  title?: string;
  trigger?: ReactNode;
}

/** "More" button that opens an action sheet (the native phone pattern for row actions). */
export function Menu({ label, items, title, trigger }: MenuProps) {
  const th = useTheme();
  const c = th.color;
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable
        role="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onPress={() => setOpen(true)}
        style={({ pressed }) => ({ minWidth: touch.md, height: touch.md, paddingHorizontal: trigger ? 8 : 0, borderRadius: 999, alignItems: "center", justifyContent: "center", backgroundColor: pressed ? c.hover : "transparent" })}
      >
        {trigger ?? <Text style={{ color: c.text, fontSize: 20, lineHeight: 20, fontWeight: "700" }}>⋯</Text>}
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable aria-label="Close menu" onPress={() => setOpen(false)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }} />
        <View role="menu" style={{ backgroundColor: c.surface, borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 8, paddingBottom: 24 }}>
          {title && <Text role="heading" style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm, paddingHorizontal: 20, paddingVertical: 10 }}>{title}</Text>}
          {items.map((it) => (
            <Pressable
              key={it.label}
              role="menuitem"
              aria-disabled={!!it.disabled}
              disabled={it.disabled}
              onPress={() => { setOpen(false); it.onSelect(); }}
              style={({ pressed }) => ({ minHeight: touch.lg, paddingHorizontal: 20, justifyContent: "center", backgroundColor: pressed ? c.hover : "transparent", opacity: it.disabled ? 0.4 : 1 })}
            >
              <Text style={{ color: it.tone === "danger" ? c.danger : c.text, fontFamily: th.font.body, ...t.fontSize.md }}>{it.label}</Text>
            </Pressable>
          ))}
          <View style={{ height: 1, backgroundColor: c.border, marginVertical: 6 }} />
          <Pressable role="button" onPress={() => setOpen(false)} style={({ pressed }) => ({ minHeight: touch.lg, paddingHorizontal: 20, justifyContent: "center", backgroundColor: pressed ? c.hover : "transparent" })}>
            <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.semibold, ...t.fontSize.md }}>Cancel</Text>
          </Pressable>
        </View>
      </Modal>
    </>
  );
}
