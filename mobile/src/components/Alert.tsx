import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: string;
  action?: ReactNode;
  onDismiss?: () => void;
}

const glyph: Record<AlertTone, string> = { info: "i", success: "✓", warning: "!", danger: "!" };
const word: Record<AlertTone, string> = { info: "Info", success: "Success", warning: "Warning", danger: "Error" };

/** A message that stays until it's fixed or dismissed (unlike a Toast). Errors are announced right away. */
export function Alert({ tone = "info", title, children, action, onDismiss }: AlertProps) {
  const th = useTheme();
  const c = th.color;
  const col = c[tone];
  const urgent = tone === "danger" || tone === "warning";
  return (
    <View role={urgent ? "alert" : "status"} aria-live={urgent ? "assertive" : "polite"}
      style={{ flexDirection: "row", gap: 12, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border, borderLeftWidth: 4, borderLeftColor: col, borderRadius: 8, padding: 14 }}>
      <View aria-hidden style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: col, alignItems: "center", justifyContent: "center", marginTop: 1 }}>
        <Text style={{ color: col, fontSize: 12, lineHeight: 14, fontWeight: "800" }}>{glyph[tone]}</Text>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text aria-label={`${word[tone]}: ${title}`} style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.semibold, ...t.fontSize.md }}>{title}</Text>
        {children && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.base }}>{children}</Text>}
        {action && <View style={{ marginTop: 6 }}>{action}</View>}
      </View>
      {onDismiss && (
        <Pressable role="button" aria-label="Dismiss" onPress={onDismiss}
          style={({ pressed }) => ({ width: touch.md, height: touch.md, margin: -10, alignItems: "center", justifyContent: "center", opacity: pressed ? 0.6 : 1 })}>
          <Text style={{ color: c.muted, fontSize: 16 }}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}
