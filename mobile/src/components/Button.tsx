import { ActivityIndicator, Pressable, Text, type PressableProps } from "react-native";
import { t, touch, useTheme } from "../theme";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps extends Omit<PressableProps, "children" | "style"> {
  title: string;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

/** Primary action control. Heights meet the 44pt touch-target minimum at md and lg. */
export function Button({ title, variant = "primary", size = "md", loading, disabled, fullWidth, ...rest }: ButtonProps) {
  const th = useTheme();
  const c = th.color;
  const bg = { primary: c.accent, secondary: c.surface, ghost: "transparent", danger: c.danger }[variant];
  const fg = { primary: c.onAccent, secondary: c.text, ghost: c.text, danger: c.onDanger }[variant];
  const off = disabled || loading;
  const font = size === "lg" ? t.fontSize.md : size === "sm" ? t.fontSize.sm : t.fontSize.base;
  return (
    <Pressable
      role="button"
      aria-disabled={!!off}
      aria-busy={!!loading}
      disabled={!!off}
      style={({ pressed }) => ({
        height: touch[size],
        paddingHorizontal: size === "sm" ? 12 : size === "lg" ? 20 : 16,
        borderRadius: th.buttonRadius,
        backgroundColor: pressed && !off && variant !== "primary" && variant !== "danger" ? c.hover : bg,
        borderWidth: variant === "secondary" ? 1 : 0,
        borderColor: c.border,
        opacity: off ? 0.5 : pressed && (variant === "primary" || variant === "danger") ? 0.88 : 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        alignSelf: fullWidth ? "stretch" : "flex-start",
      })}
      {...rest}
    >
      {loading && <ActivityIndicator size="small" color={fg} />}
      <Text style={{ color: fg, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...font }}>{title}</Text>
    </Pressable>
  );
}
