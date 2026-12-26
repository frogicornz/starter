import { createContext, useContext, type ReactNode } from "react";
// @ts-ignore generated JS module with its own .d.ts
import { getTheme, tokens } from "../../packages/tokens/dist/native.js";

// The full kit adds "linen" | "night" | "mint" | "studio": https://frogicornz.com
export type ThemeName = "ledger";

export interface Theme {
  name: ThemeName;
  mode: "light" | "dark";
  color: Record<
    "bg" | "surface" | "subtle" | "hover" | "border" | "text" | "muted" | "accent" | "onAccent" | "onDanger" | "success" | "warning" | "danger" | "info",
    string
  >;
  font: { body: string; heading: string; mono: string };
  buttonRadius: number;
  cardRadius: number;
  shadow: Record<"sm" | "md", object>;
}

export const t = tokens as {
  space: Record<string, number>;
  radius: Record<string, number>;
  fontSize: Record<string, { fontSize: number; lineHeight: number }>;
  fontWeight: Record<"regular" | "medium" | "semibold" | "bold", "400" | "500" | "600" | "700">;
  motion: { duration: Record<"fast" | "base" | "slow", number> };
};

/** Mobile touch targets: at least 44pt tall, per platform guidelines. */
export const touch = { sm: 36, md: 44, lg: 52 };

const ThemeContext = createContext<Theme>({ name: "ledger", ...getTheme("ledger") });

/** Wrap your app once: <ThemeProvider theme="ledger">…</ThemeProvider> */
export function ThemeProvider({ theme = "ledger", children }: { theme?: ThemeName; children: ReactNode }) {
  return <ThemeContext.Provider value={{ name: theme, ...getTheme(theme) }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
