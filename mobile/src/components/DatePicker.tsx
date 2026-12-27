import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { t, touch, useTheme } from "../theme";

export interface DatePickerProps {
  label: string;
  /** "YYYY-MM-DD" */
  value?: string;
  onChange?: (value: string) => void;
  hint?: string;
  placeholder?: string;
  /** Earliest allowed date, "YYYY-MM-DD". */
  min?: string;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const parse = (s?: string) => { const m = s && /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); return m ? { y: +m[1], m: +m[2] - 1, d: +m[3] } : undefined; };
export const formatDate = (s?: string) => { const p = parse(s); return p ? `${MONTHS[p.m].slice(0, 3)} ${p.d}, ${p.y}` : undefined; };

/** Date field that opens a month calendar in a bottom sheet. No extra packages needed. */
export function DatePicker({ label, value, onChange, hint, placeholder = "Choose a date", min }: DatePickerProps) {
  const th = useTheme();
  const c = th.color;
  const now = new Date();
  const sel = parse(value);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ y: sel?.y ?? now.getFullYear(), m: sel?.m ?? now.getMonth() });
  const first = new Date(view.y, view.m, 1).getDay();
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const cells: Array<number | null> = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const today = iso(now.getFullYear(), now.getMonth(), now.getDate());
  const shift = (d: number) => setView(({ y, m }) => { const n = new Date(y, m + d, 1); return { y: n.getFullYear(), m: n.getMonth() }; });
  const navBtn = (txt: string, a11y: string, d: number) => (
    <Pressable role="button" aria-label={a11y} onPress={() => shift(d)} style={({ pressed }) => ({ width: touch.md, height: touch.md, borderRadius: 999, alignItems: "center", justifyContent: "center", backgroundColor: pressed ? c.hover : "transparent" })}>
      <Text style={{ color: c.text, fontSize: 20 }}>{txt}</Text>
    </Pressable>
  );
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.sm }}>{label}</Text>
      <Pressable
        role="button"
        aria-label={`${label}: ${formatDate(value) ?? "not chosen"}`}
        accessibilityHint="Opens a calendar"
        onPress={() => { if (sel) setView({ y: sel.y, m: sel.m }); setOpen(true); }}
        style={{ height: touch.md, borderRadius: 8, borderWidth: 1, borderColor: c.border, backgroundColor: c.surface, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
      >
        <Text style={{ color: value ? c.text : c.muted, fontFamily: th.font.body, ...t.fontSize.md }}>{formatDate(value) ?? placeholder}</Text>
        <Text style={{ color: c.muted, fontSize: 14 }} accessible={false}>📅</Text>
      </Pressable>
      {hint && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{hint}</Text>}
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable aria-label="Close calendar" onPress={() => setOpen(false)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }} />
        <View style={{ backgroundColor: c.surface, borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 16, paddingBottom: 28 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            {navBtn("‹", "Previous month", -1)}
            <Text role="heading" aria-live="polite" style={{ color: c.text, fontFamily: th.font.heading, fontWeight: t.fontWeight.semibold, ...t.fontSize.lg }}>{MONTHS[view.m]} {view.y}</Text>
            {navBtn("›", "Next month", 1)}
          </View>
          <View style={{ flexDirection: "row", marginTop: 8 }}>
            {DAYS.map((d, i) => <Text key={i} accessible={false} style={{ flex: 1, textAlign: "center", color: c.muted, fontFamily: th.font.body, ...t.fontSize.xs }}>{d}</Text>)}
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 4 }}>
            {cells.map((d, i) => {
              if (!d) return <View key={i} style={{ width: `${100 / 7}%`, height: touch.md }} />;
              const key = iso(view.y, view.m, d);
              const isSel = key === value;
              const off = !!min && key < min;
              return (
                <View key={i} style={{ width: `${100 / 7}%`, height: touch.md, alignItems: "center", justifyContent: "center" }}>
                  <Pressable
                    role="button"
                    aria-label={`${DAY_NAMES[new Date(view.y, view.m, d).getDay()]}, ${MONTHS[view.m]} ${d}${key === today ? ", today" : ""}`}
                    aria-selected={isSel}
                    aria-disabled={off}
                    disabled={off}
                    onPress={() => { onChange?.(key); setOpen(false); }}
                    style={({ pressed }) => ({ width: 40, height: 40, borderRadius: 999, alignItems: "center", justifyContent: "center", backgroundColor: isSel ? c.accent : pressed ? c.hover : "transparent", borderWidth: key === today && !isSel ? 1 : 0, borderColor: c.border, opacity: off ? 0.35 : 1 })}
                  >
                    <Text style={{ color: isSel ? c.onAccent : c.text, fontFamily: th.font.body, fontWeight: isSel ? t.fontWeight.semibold : t.fontWeight.regular, ...t.fontSize.base }}>{d}</Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        </View>
      </Modal>
    </View>
  );
}
