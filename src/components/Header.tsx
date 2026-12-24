import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useBasket, useLang } from "../store";
import { FSSAI, PHONE_DISPLAY, WA_LINK } from "../data";
import type { Lang } from "../translations";
import { scrollToTarget } from "../smooth";

const NAV = [
  { id: "home", key: "navHome" },
  { id: "products", key: "navProducts" },
  { id: "combos", key: "navCombos" },
  { id: "story", key: "navStory" },
  { id: "contact", key: "navContact" },
];

function LangSwitch({ id }: { id: string }) {
  const { lang, setLang } = useLang();
  const opts: { v: Lang; label: string }[] = [
    { v: "en", label: "EN" },
    { v: "mr", label: "मराठी" },
    { v: "hi", label: "हिन्दी" },
  ];
  return (
    <div role="group" aria-label="Select language" className="relative flex rounded-full border border-honey/30 bg-white/5 p-1">
      {opts.map((o) => (
        <button
          key={o.v}
          type="button"
          onClick={() => setLang(o.v)}
          aria-pressed={lang === o.v}
          className={`relative z-10 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${lang === o.v ? "text-forest-deep" : "text-cream/80 hover:text-white"}`}
        >
          {lang === o.v && (
            <motion.span
              layoutId={`lang-pill-${id}`}
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-honey-light to-honey"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-honey-light via-honey to-[#e08a00] font-display text-xl font-bold text-forest-deep shadow-[0_6px_18px_-4px_rgba(244,168,29,0.8)] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(360deg)] ${className}`}
    >
      K
    </span>
  );
}

export function Brand() {
  const { t } = useLang();
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="Kushai Naturals home">
      <BrandMark />
      <span className="flex flex-col leading-none">
        <strong className="font-display text-lg tracking-[0.12em] text-cream">{t("brandName")}</strong>
        <small className="mt-1 text-[0.62rem] font-bold tracking-[0.38em] text-honey">{t("brandSub")}</small>
      </span>
    </a>
  );
}

export default function Header() {
  const { t } = useLang();
  const { count, setOpen, bump } = useBasket();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="relative z-50 bg-forest-deep text-[0.72rem] text-cream/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2">
          <span className="hidden truncate sm:block">{t("topTagline")}</span>
          <span className="truncate sm:hidden">FSSAI Lic. {FSSAI}</span>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="shrink-0 font-bold text-honey hover:text-honey-light">
            WhatsApp: {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-forest-deep/80 py-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-xl" : "bg-forest-deep py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5">
          <Brand />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active === n.id ? "text-forest-deep" : "text-cream/85 hover:text-white"}`}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-br from-honey-light to-honey"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{t(n.key)}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <LangSwitch id="desktop" />
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open order basket"
              className="relative flex items-center gap-2 rounded-full border border-honey/40 bg-honey/10 px-4 py-2.5 text-sm font-bold text-cream transition hover:bg-honey hover:text-forest-deep"
            >
              <span>🧺</span>
              <span className="hidden sm:inline">{t("basketBtn")}</span>
              <motion.span
                key={bump}
                initial={{ scale: 1.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 12 }}
                className="flex h-5 min-w-5 items-center justify-center rounded-full bg-honey px-1 text-[0.7rem] font-extrabold text-forest-deep"
              >
                {count}
              </motion.span>
            </button>
            <button
              type="button"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-honey/30 lg:hidden"
            >
              <span className={`h-0.5 w-5 bg-cream transition-all ${menu ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-0.5 w-5 bg-cream transition-all ${menu ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-5 bg-cream transition-all ${menu ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menu && (
            <motion.nav
              initial={{ opacity: 0, rotateX: -30, y: -10 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -30, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top", transformPerspective: 800 }}
              className="mx-4 mt-3 overflow-hidden rounded-3xl border border-honey/25 bg-forest-deep/95 p-3 backdrop-blur-xl lg:hidden"
              aria-label="Mobile navigation"
            >
              {NAV.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => setMenu(false)}
                  className={`block rounded-2xl px-4 py-3 text-base font-semibold ${active === n.id ? "bg-honey/15 text-honey" : "text-cream"}`}
                >
                  {t(n.key)}
                </motion.a>
              ))}
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-honey/15 px-2 pt-3 md:hidden">
                <span className="text-xs font-bold uppercase tracking-widest text-cream/60">{t("langLabel")}</span>
                <LangSwitch id="mobile" />
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export { scrollToTarget };
