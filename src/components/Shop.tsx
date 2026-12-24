import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { COMBOS, PRODUCTS, WA_OTHER, waEnquiry, type Category } from "../data";
import { useBasket, useLang } from "../store";
import { Eyebrow, Html, Reveal, T, Tilt } from "./ui";

const FILTERS: { id: "all" | Category; key: string }[] = [
  { id: "all", key: "fltAll" },
  { id: "produce", key: "fltProduce" },
  { id: "spices", key: "fltSpices" },
  { id: "honey", key: "fltHoney" },
];

export function Products() {
  const { t } = useLang();
  const { add } = useBasket();
  const [filter, setFilter] = useState<"all" | Category>("all");
  const list = PRODUCTS.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section id="products" className="honeycomb-dark relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-honey/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-40 h-96 w-96 rounded-full bg-leaf/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Eyebrow k="prodEyebrow" dark />
            <h2 className="display on-light mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)] text-forest">
              <Html k="prodTitle" />
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
              <T k="prodLead" />
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
                  filter === f.id ? "border-transparent text-cream" : "border-forest/20 bg-white/60 text-forest hover:border-forest/50"
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-forest shadow-lg shadow-forest/30"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{t(f.key)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 [perspective:1400px]">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 60, rotateX: -20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 40 }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Tilt glare={false} className="h-full rounded-[1.8rem] bg-white p-3 shadow-[0_24px_60px_-28px_rgba(18,48,31,0.45)] ring-1 ring-forest/5 hover:shadow-[0_40px_80px_-30px_rgba(18,48,31,0.6)]" max={8}>
                  <div className={`pop relative aspect-[4/3.4] overflow-hidden rounded-[1.3rem] bg-gradient-to-br ${p.glow} shadow-xl ${p.fit === "contain" ? "p-2.5" : ""}`}>
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-[900ms] ease-out hover:scale-105 ${
                        p.fit === "contain" ? "rounded-xl object-contain" : "object-cover"
                      }`}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-forest-deep/85 px-3 py-1.5 text-[0.62rem] font-extrabold tracking-[0.14em] text-honey-light backdrop-blur">
                      {p.tagIsKey ? t(p.tag) : p.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-extrabold text-chilli shadow">
                      −{Math.round(((p.mrp - p.price) / p.mrp) * 100)}%
                    </span>
                  </div>
                  <div className="flex flex-col px-3 pb-3 pt-5 [transform:translateZ(24px)]">
                    <div className="text-[0.68rem] font-extrabold tracking-[0.2em] text-leaf">{t(p.typeKey)}</div>
                    <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-forest">{t(p.titleKey)}</h3>
                    <p className="mt-3 min-h-[4.2rem] text-sm leading-relaxed text-ink/70">{t(p.descKey)}</p>
                    <div className="mt-4 flex items-baseline gap-2.5">
                      <strong className="font-display text-3xl text-forest">₹{p.price}</strong>
                      <del className="text-sm text-ink/45">₹{p.mrp}</del>
                      <small className="text-xs text-ink/55">{t("catalogPrice")}</small>
                    </div>
                    <div className="mt-5 flex gap-3">
                      <button
                        type="button"
                        onClick={() => add({ id: p.id, product: p.name, price: p.price, unit: p.unit })}
                        className="btn btn-forest flex-1 !py-3"
                      >
                        {t("btnAddBasket")}
                      </button>
                      <a
                        href={waEnquiry(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Direct WhatsApp"
                        className="btn border-[#25d366]/40 bg-[#25d366]/10 !px-4 !py-3 text-[#128c4a] hover:bg-[#25d366] hover:text-white"
                      >
                        WA ↗
                      </a>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-14">
          <div className="flex flex-col items-start justify-between gap-5 rounded-[1.8rem] border border-honey/40 bg-gradient-to-r from-honey/20 via-honey-light/25 to-honey/10 p-7 sm:flex-row sm:items-center">
            <p className="font-display text-xl text-forest sm:text-2xl">
              <T k="moreText" />
            </p>
            <a href={WA_OTHER} target="_blank" rel="noopener noreferrer" className="btn btn-forest shrink-0">
              <T k="moreCta" /> <span aria-hidden>↗</span>
            </a>
          </div>
          <p className="mt-6 max-w-4xl text-xs leading-relaxed text-ink/55">
            <T k="catalogNote" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Combos() {
  const { t } = useLang();
  const { addMany } = useBasket();
  return (
    <section id="combos" className="grain relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,168,29,0.2),transparent_55%),radial-gradient(ellipse_at_90%_100%,rgba(90,154,63,0.28),transparent_55%)]" />
      <div className="honeycomb pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(180deg,black,transparent_80%)]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="max-w-3xl">
          <Eyebrow k="comboEyebrow" />
          <h3 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)]">
            <span className="gold-text">
              <T k="comboTitle" />
            </span>
          </h3>
          <p className="mt-5 text-base leading-relaxed text-cream/75 sm:text-lg">
            <T k="comboLead" />
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3 [perspective:1400px]">
          {COMBOS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.12}>
              <Tilt className="group h-full rounded-[2rem] border border-honey/25 bg-gradient-to-b from-white/10 to-white/[0.02] p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]" max={11}>
                {/* fanned photo stack */}
                <div className="pop-lg relative mx-auto mb-6 h-44 w-full">
                  {c.imgs.map((src, k) => {
                    const n = c.imgs.length;
                    const off = k - (n - 1) / 2;
                    return (
                      <img
                        key={k}
                        src={src}
                        alt=""
                        loading="lazy"
                        className="absolute left-1/2 top-1/2 h-36 w-28 rounded-2xl border-2 border-honey-light/70 object-cover shadow-2xl transition-all duration-700 ease-out group-hover:-translate-y-[58%]"
                        style={{
                          transform: `translate(-50%, -50%) translateX(${off * 62}px) rotate(${off * 9}deg) translateZ(${k * 12}px)`,
                          zIndex: 10 - Math.abs(off) * 2,
                        }}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center gap-3 [transform:translateZ(30px)]">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${c.accent} text-xl shadow-lg`}>{c.emoji}</span>
                  <strong className="font-display text-2xl leading-tight text-cream">{t(c.titleKey)}</strong>
                </div>
                <small className="mt-3 block min-h-[2.6rem] text-sm leading-relaxed text-cream/70 [transform:translateZ(20px)]">{t(c.descKey)}</small>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-honey/15 pt-5 [transform:translateZ(30px)]">
                  <span className="font-display text-3xl font-semibold text-honey-light">₹{c.price}</span>
                  <button type="button" onClick={() => addMany(c.items)} className="btn btn-honey !py-3">
                    {t("btnAddPack")}
                  </button>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
