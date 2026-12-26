import { useState } from "react";
import { Image, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface AvatarProps {
  name: string;
  /** Photo URL. Initials show when missing or it fails to load. */
  uri?: string;
  size?: "sm" | "md" | "lg";
  /** Hide from screen readers when the name is already shown next to it. */
  decorative?: boolean;
}

const px = { sm: 28, md: 40, lg: 56 };

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "?";
}

/** Photo, or initials when there's no photo or it fails to load. */
export function Avatar({ name, uri, size = "md", decorative }: AvatarProps) {
  const th = useTheme();
  const c = th.color;
  const [broken, setBroken] = useState(false);
  const d = px[size];
  return (
    <View
      accessible={!decorative}
      aria-hidden={decorative}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      style={{ width: d, height: d, borderRadius: d / 2, overflow: "hidden", backgroundColor: c.subtle, borderWidth: 1, borderColor: c.border, alignItems: "center", justifyContent: "center" }}
    >
      {uri && !broken ? (
        <Image source={{ uri }} onError={() => setBroken(true)} style={{ width: d, height: d }} />
      ) : (
        <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.semibold, fontSize: d * 0.36 }}>{initials(name)}</Text>
      )}
    </View>
  );
}
