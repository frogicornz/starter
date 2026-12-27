import type { ReactNode } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Buttons pinned to the bottom, e.g. Clear and Apply. */
  footer?: ReactNode;
}

/**
 * A panel that slides up from the bottom, for quick filters or settings: the phone version of a popover.
 * Tap outside, the ✕, or the back gesture to close.
 */
export function Sheet({ open, onClose, title, children, footer }: SheetProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable aria-label="Close" onPress={onClose} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }} />
      <View aria-modal role="dialog" aria-label={title} style={{ backgroundColor: c.surface, borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 24, maxHeight: "85%" }}>
        <View style={{ alignItems: "center", paddingTop: 8 }}><View style={{ width: 36, height: 4, borderRadius: 2, backgroundColor: c.border }} /></View>
        <View style={{ flexDirection: "row", alignItems: "center", paddingLeft: 20, paddingRight: 8, paddingVertical: 4 }}>
          <Text role="heading" style={{ flex: 1, color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.lg }}>{title}</Text>
          <Pressable role="button" aria-label="Close" onPress={onClose} style={({ pressed }) => ({ width: touch.md, height: touch.md, alignItems: "center", justifyContent: "center", opacity: pressed ? 0.6 : 1 })}>
            <Text style={{ color: c.muted, fontSize: 18 }}>✕</Text>
          </Pressable>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 4, gap: 4 }}>{children}</View>
        {footer && <View style={{ flexDirection: "row", gap: 10, justifyContent: "flex-end", paddingHorizontal: 20, paddingTop: 16 }}>{footer}</View>}
      </View>
    </Modal>
  );
}
