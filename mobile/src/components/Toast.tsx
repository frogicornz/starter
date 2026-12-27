import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AccessibilityInfo, Animated, Pressable, Text, View , Platform } from "react-native";
import { t, useTheme } from "../theme";

export type ToastTone = "neutral" | "success" | "danger";
interface ToastItem { id: number; title: string; description?: string; tone: ToastTone }
interface ToastApi { show: (x: { title: string; description?: string; tone?: ToastTone; duration?: number }) => void }

const ToastContext = createContext<ToastApi | null>(null);

function ToastView({ item, onDismiss }: { item: ToastItem; onDismiss: () => void }) {
  const th = useTheme();
  const c = th.color;
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (!alive) return;
      if (reduce) anim.setValue(1);
      else Animated.timing(anim, { toValue: 1, duration: 200, useNativeDriver: Platform.OS !== "web" }).start();
    });
    AccessibilityInfo.announceForAccessibility([item.title, item.description].filter(Boolean).join(". "));
    return () => { alive = false; };
  }, [anim, item]);
  const bar = { neutral: c.muted, success: c.success, danger: c.danger }[item.tone];
  return (
    <Animated.View style={{ opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }] }}>
      <View accessibilityLiveRegion="polite" style={{ flexDirection: "row", overflow: "hidden", backgroundColor: c.surface, borderRadius: th.cardRadius, borderWidth: 1, borderColor: c.border, ...th.shadow.md }}>
        <View style={{ width: 4, backgroundColor: bar }} />
        <View style={{ flex: 1, padding: 14, flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: c.text, fontFamily: th.font.body, fontWeight: t.fontWeight.medium, ...t.fontSize.md }}>{item.title}</Text>
            {item.description && <Text style={{ color: c.muted, fontFamily: th.font.body, ...t.fontSize.sm }}>{item.description}</Text>}
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Dismiss notification" onPress={onDismiss} hitSlop={12}>
            <Text style={{ color: c.muted, fontSize: 18, lineHeight: 20 }}>×</Text>
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

/** Wrap your app once, inside ThemeProvider. Toasts sit at the bottom of the screen. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(1);
  const dismiss = useCallback((id: number) => setItems((xs) => xs.filter((x) => x.id !== id)), []);
  const show = useCallback<ToastApi["show"]>(({ title, description, tone = "neutral", duration = 5000 }) => {
    const id = next.current++;
    setItems((xs) => [...xs.slice(-2), { id, title, description, tone }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss]);
  return (
    <ToastContext.Provider value={{ show }}>
      <View style={{ flex: 1 }}>
        {children}
        <View pointerEvents="box-none" style={{ position: "absolute", left: 16, right: 16, bottom: 24, gap: 8 }}>
          {items.map((it) => <ToastView key={it.id} item={it} onDismiss={() => dismiss(it.id)} />)}
        </View>
      </View>
    </ToastContext.Provider>
  );
}

/** Returns { show } for showing a toast: show({ title, description?, tone? }). Use inside ToastProvider. */
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
