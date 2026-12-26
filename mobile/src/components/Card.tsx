import type { ReactNode } from "react";
import { Text, View, type ViewProps } from "react-native";
import { t, useTheme } from "../theme";

export interface CardProps extends ViewProps {
  title?: string;
  description?: string;
  action?: ReactNode;
  footer?: ReactNode;
}

/** Surface for grouping related content. */
export function Card({ title, description, action, footer, children, style, ...rest }: CardProps) {
  const th = useTheme();
  const c = th.color;
  return (
    <View style={[{ backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, borderRadius: th.cardRadius }, style]} {...rest}>
      {(title || action) && (
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 12, paddingHorizontal: 16, paddingTop: 16 }}>
          <View style={{ flex: 1 }}>
            {title && <Text accessibilityRole="header" style={{ color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.md }}>{title}</Text>}
            {description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm, marginTop: 2 }}>{description}</Text>}
          </View>
          {action}
        </View>
      )}
      <View style={{ padding: 16 }}>{children}</View>
      {footer && <View style={{ borderTopWidth: 1, borderTopColor: c.border, paddingHorizontal: 16, paddingVertical: 12 }}>{footer}</View>}
    </View>
  );
}
