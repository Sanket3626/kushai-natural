import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useBasket, useLang } from "../store";
import { WA_LINK } from "../data";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden />;
}

export function PointerAura() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="pointer-aura" aria-hidden />;
}

export function FloatingWhatsApp() {
  const { t } = useLang();
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title={t("cntBtn")}
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 220, damping: 14 }}
      whileHover={{ scale: 1.12, rotate: -6 }}
      whileTap={{ scale: 0.92 }}
      className="pulse-ring fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.7)]"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden>
        <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.19 1.6 6.02L4 29l8.14-1.56a12 12 0 0 0 3.9.65h.01C22.68 28.09 28 22.7 28 16.07 28 9.4 22.7 3 16.04 3Zm0 22.1c-1.2 0-2.37-.32-3.4-.93l-.24-.15-4.83.93.98-4.7-.16-.25a9.07 9.07 0 0 1-1.4-4.87c0-5.04 4.1-9.14 9.15-9.14 5.04 0 9.13 4.1 9.13 9.14s-4.1 9.97-9.23 9.97Zm5.02-6.85c-.28-.14-1.63-.8-1.88-.9-.25-.09-.43-.14-.62.14-.18.27-.7.9-.86 1.08-.16.18-.32.2-.6.07-.27-.14-1.15-.42-2.2-1.35-.8-.72-1.35-1.6-1.5-1.87-.16-.28-.02-.43.12-.56.12-.12.27-.32.4-.48.14-.16.18-.27.27-.46.1-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.54-.45-.46-.62-.47h-.53c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.98 2.65 1.12 2.83.14.18 1.94 2.96 4.7 4.15.66.28 1.17.45 1.57.58.66.2 1.26.17 1.73.1.53-.08 1.63-.67 1.86-1.31.23-.64.23-1.19.16-1.31-.07-.11-.25-.18-.53-.32Z" />
      </svg>
    </motion.a>
  );
}

export function Toast() {
  const { toast } = useBasket();
  const { t } = useLang();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast}
          initial={{ y: 40, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="fixed bottom-24 left-1/2 z-[70] flex max-w-[90vw] items-center gap-3 rounded-full border border-honey/40 bg-forest-deep/95 px-5 py-3 text-sm font-semibold text-cream shadow-2xl backdrop-blur"
          style={{ x: "-50%" }}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-honey text-forest-deep">✓</span>
          <span className="truncate">
            {toast} · {t("basketBtn")}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
