import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useBasket, useLang } from "../store";
import { lockScroll } from "../smooth";

export default function BasketDrawer() {
  const { open, setOpen, items, total, change, send } = useBasket();
  const { t } = useLang();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [pref, setPref] = useState("Home delivery enquiry");

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, setOpen]);

  const field =
    "w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-honey focus:ring-4 focus:ring-honey/25";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-forest-deep/70 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="basketTitle"
        >
          <motion.aside
            initial={{ x: "100%", rotateY: -18 }}
            animate={{ x: 0, rotateY: 0 }}
            exit={{ x: "100%", rotateY: -18 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            style={{ transformPerspective: 1400, transformOrigin: "100% 50%" }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-full max-w-md flex-col bg-cream shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between bg-forest-deep px-6 py-5 text-cream">
              <strong id="basketTitle" className="font-display text-2xl">
                🧺 {t("drawerTitle")}
              </strong>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close basket"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-honey/40 text-2xl transition hover:rotate-90 hover:bg-honey hover:text-forest-deep"
              >
                ×
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-ink/65">
                  <span className="floaty text-6xl">🍯</span>
                  <p className="max-w-xs text-sm leading-relaxed">{t("basketEmpty")}</p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((it) => (
                    <motion.div
                      key={it.id}
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -60, height: 0, marginBottom: 0 }}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-forest/10 bg-white p-4 shadow-sm"
                    >
                      <div className="min-w-0">
                        <strong className="block truncate font-display text-lg text-forest">{it.product}</strong>
                        <small className="text-xs text-ink/55">
                          {it.unit} · ₹{it.price}
                        </small>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Decrease ${it.product}`}
                          onClick={() => change(it.id, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-forest/10 font-bold text-forest transition hover:bg-forest hover:text-cream"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-bold">{it.qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${it.product}`}
                          onClick={() => change(it.id, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-honey font-bold text-forest-deep transition hover:scale-110"
                        >
                          +
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            <div className="space-y-3 border-t border-forest/10 bg-cream-2 p-5">
              <label className="block text-xs font-bold text-forest">
                {t("lblCustName")}
                <input className={`${field} mt-1.5 font-normal`} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder={t("phCustName")} />
              </label>
              <label className="block text-xs font-bold text-forest">
                {t("lblCustCity")}
                <input className={`${field} mt-1.5 font-normal`} value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} placeholder={t("phCustCity")} />
              </label>
              <label className="block text-xs font-bold text-forest">
                {t("lblDeliveryPref")}
                <select className={`${field} mt-1.5 font-normal`} value={pref} onChange={(e) => setPref(e.target.value)}>
                  <option value="Home delivery enquiry">{t("optDelivery")}</option>
                  <option value="Pickup from Tagore Nagar, Jalgaon">{t("optPickup")}</option>
                </select>
              </label>
              <div className="flex items-center justify-between pt-1 text-sm font-semibold text-forest">
                <span>{t("estTotal")}</span>
                <motion.strong key={total} initial={{ scale: 1.3, color: "#f4a81d" }} animate={{ scale: 1, color: "#12301f" }} className="font-display text-3xl">
                  ₹{total}
                </motion.strong>
              </div>
              <button type="button" onClick={() => send({ name, city, pref })} className="btn btn-honey w-full">
                {t("btnSendOrder")}
              </button>
              <p className="text-[0.7rem] leading-relaxed text-ink/55">{t("basketNote")}</p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
