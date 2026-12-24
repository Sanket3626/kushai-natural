import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { TRANSLATIONS, type Lang } from "./translations";
import { WA_LINK, type BasketLine } from "./data";

/* ---------------- Language ---------------- */
interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}
const LangContext = createContext<LangCtx>(null!);
const LANG_KEY = "kushai_naturals_lang";

function initialLang(): Lang {
  try {
    const p = new URLSearchParams(window.location.search).get("lang");
    if (p && p in TRANSLATIONS) return p as Lang;
    const s = localStorage.getItem(LANG_KEY);
    if (s && s in TRANSLATIONS) return s as Lang;
  } catch {
    /* ignore */
  }
  return "en";
}

/* ---------------- Basket ---------------- */
export interface BasketItem extends BasketLine {
  qty: number;
}
interface BasketCtx {
  items: BasketItem[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (line: BasketLine) => void;
  addMany: (lines: BasketLine[]) => void;
  change: (id: string, delta: number) => void;
  toast: string | null;
  bump: number;
  send: (opts: { name: string; city: string; pref: string }) => void;
}
const BasketContext = createContext<BasketCtx>(null!);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [items, setItems] = useState<BasketItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [bump, setBump] = useState(0);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].pageTitle;
  }, [lang]);

  const t = useCallback((key: string) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key, [lang]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const addMany = useCallback((lines: BasketLine[]) => {
    setItems((prev) => {
      const next = [...prev];
      lines.forEach((l) => {
        const i = next.findIndex((x) => x.id === l.id);
        if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + 1 };
        else next.push({ ...l, qty: 1 });
      });
      return next;
    });
    setBump((b) => b + 1);
    setToast(lines.length > 1 ? lines.map((l) => l.product).join(" + ") : lines[0].product);
  }, []);
  const add = useCallback((l: BasketLine) => addMany([l]), [addMany]);

  const change = useCallback((id: string, delta: number) => {
    setItems((prev) => prev.flatMap((x) => (x.id === id ? (x.qty + delta <= 0 ? [] : [{ ...x, qty: x.qty + delta }]) : [x])));
  }, []);

  const count = items.reduce((a, b) => a + b.qty, 0);
  const total = items.reduce((a, b) => a + b.qty * b.price, 0);

  const send = useCallback(
    ({ name, city, pref }: { name: string; city: string; pref: string }) => {
      let msg: string;
      if (items.length === 0) {
        msg = "Hello Kushai Naturals, I would like to enquire about your available farm products and prices.";
      } else {
        const lines = ["Hello Kushai Naturals, I would like to place an order enquiry:"];
        items.forEach((i) => lines.push(`• ${i.product} × ${i.qty} (Catalog ₹${i.price} each = ₹${i.price * i.qty})`));
        lines.push(`Estimated Catalog Total: ₹${total}`);
        lines.push(`Preference: ${pref}`);
        if (name.trim()) lines.push(`Name: ${name.trim()}`);
        if (city.trim()) lines.push(`Area/City: ${city.trim()}`);
        lines.push("", "Please confirm current stock, final price and delivery charges.");
        msg = lines.join("\n");
      }
      window.open(`${WA_LINK}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    },
    [items, total],
  );

  const langValue = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  const basketValue = useMemo(
    () => ({ items, count, total, open, setOpen, add, addMany, change, toast, bump, send }),
    [items, count, total, open, add, addMany, change, toast, bump, send],
  );

  return (
    <LangContext.Provider value={langValue}>
      <BasketContext.Provider value={basketValue}>{children}</BasketContext.Provider>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
export const useBasket = () => useContext(BasketContext);
