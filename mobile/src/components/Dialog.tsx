import type { ReactNode } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  actions?: ReactNode;
}

/** Centered modal. Android back button and tapping the backdrop both close it. */
export function Dialog({ open, onClose, title, description, children, actions }: DialogProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
        <Pressable accessibilityLabel="Close dialog" onPress={onClose} style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "rgba(0,0,0,0.4)" }} />
        <View accessibilityViewIsModal style={{ backgroundColor: c.surface, borderRadius: th.cardRadius + 4, borderWidth: 1, borderColor: c.border, padding: 20, ...th.shadow.md }}>
          <Text accessibilityRole="header" style={{ color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.xl }}>{title}</Text>
          {description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.md, marginTop: 8 }}>{description}</Text>}
          {children && <View style={{ marginTop: 16 }}>{children}</View>}
          {actions && <View style={{ marginTop: 20, flexDirection: "row", justifyContent: "flex-end", flexWrap: "wrap", gap: 8 }}>{actions}</View>}
        </View>
      </View>
    </Modal>
  );
}
