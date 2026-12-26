import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface EmptyStateProps {
  title: string;
  description?: string;
  /** A short emoji or small icon element. */
  icon?: ReactNode;
  /** Usually one Button that fixes the empty state. */
  action?: ReactNode;
}

/** What to show when a list has nothing in it yet. Always say what to do next. */
export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <View style={{ alignItems: "center", gap: 10, paddingVertical: 32, paddingHorizontal: 20, borderWidth: 1, borderStyle: "dashed", borderColor: c.border, borderRadius: th.cardRadius }}>
      {icon != null && (
        <View aria-hidden style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.subtle, alignItems: "center", justifyContent: "center" }}>
          {typeof icon === "string" ? <Text style={{ fontSize: 22 }}>{icon}</Text> : icon}
        </View>
      )}
      <Text role="heading" style={{ color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.md, textAlign: "center" }}>{title}</Text>
      {description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.base, textAlign: "center", maxWidth: 320 }}>{description}</Text>}
      {action && <View style={{ marginTop: 4 }}>{action}</View>}
    </View>
  );
}
