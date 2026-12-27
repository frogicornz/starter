import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { t, useTheme } from "../theme";

export interface HintProps {
  /** Name of what the hint explains, e.g. "late fees". Read as "About late fees". */
  topic: string;
  content: string;
}

/**
 * Mobile version of a tooltip: phones have no hover, so tap the (i) to show or hide
 * a short explanation right below. Keep it optional info.
 */
export function Hint({ topic, content }: HintProps) {
  const th = useTheme();
  const c = th.color;
  const [open, setOpen] = useState(false);
  return (
    <View style={{ alignSelf: "flex-start" }}>
      <Pressable
        role="button"
        aria-label={`About ${topic}`}
        aria-expanded={open}
        onPress={() => setOpen((o) => !o)}
        hitSlop={10}
        style={({ pressed }) => ({ width: 24, height: 24, borderRadius: 12, borderWidth: 1, borderColor: c.border, alignItems: "center", justifyContent: "center", backgroundColor: open || pressed ? c.hover : "transparent" })}
      >
        <Text style={{ color: c.muted, fontFamily: th.font.body, fontWeight: t.fontWeight.semibold, fontSize: 12, lineHeight: 14 }}>i</Text>
      </Pressable>
      {open && (
        <View aria-live="polite" style={{ marginTop: 8, maxWidth: 260, backgroundColor: c.text, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 }}>
          <Text style={{ color: c.bg, fontFamily: th.font.body, ...t.fontSize.sm }}>{content}</Text>
        </View>
      )}
    </View>
  );
}
