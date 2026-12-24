import { useId, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Eyebrow, Html, Reveal, T, Tilt } from "./ui";
import { FSSAI, IMAGES, MAPS_LINK, PHONE_DISPLAY, VALUE_IMAGES, WA_CATALOG, WA_LINK } from "../data";
import { useLang } from "../store";

/* ---------- rotating text seal ---------- */
function Seal({ text, className = "" }: { text: string; className?: string }) {
  const pathId = useId();
  return (
    <div className={`relative rounded-full bg-cream/95 shadow-xl ${className}`}>
      <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
        <defs>
          <path id={pathId} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-forest text-[13px] font-bold uppercase" style={{ fontFamily: "var(--font-sans)" }}>
          <textPath href={`#${pathId}`} textLength="484" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-[26%] flex items-center justify-center rounded-full bg-gradient-to-br from-honey-light to-honey font-display text-3xl font-bold text-forest-deep shadow-xl">
        K
      </span>
    </div>
  );
}

/* ---------- Intro ---------- */
export function Intro() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const a = { x: useTransform(sx, (v) => v * 26), y: useTransform(sy, (v) => v * 26) };
  const b = { x: useTransform(sx, (v) => v * -34), y: useTransform(sy, (v) => v * -20) };
  const c = { x: useTransform(sx, (v) => v * 48), y: useTransform(sy, (v) => v * 36) };
  const rY = useTransform(sx, (v) => v * 10);
  const rX = useTransform(sy, (v) => v * -8);

  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-honey/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow k="introEyebrow" dark />
            <h2 className="display on-light mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)] text-forest">
              <Html k="introTitle" />
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              <T k="introP1" />
            </p>
            <p>
              <T k="introP2" />
            </p>
            <a href="#story" className="group mt-2 inline-flex items-center gap-3 font-bold text-forest">
              <span className="border-b-2 border-honey pb-1">
                <T k="introLink" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream transition-transform duration-500 group-hover:translate-x-2 group-hover:rotate-[-45deg]">
                →
              </span>
            </a>
          </Reveal>
        </div>

        {/* floating photo collage */}
        <Reveal rotate={0} y={30}>
          <motion.div
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
              my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
            }}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            style={{ rotateX: rX, rotateY: rY, transformPerspective: 1200 }}
            className="relative mx-auto h-[420px] w-full max-w-[520px] sm:h-[500px] [transform-style:preserve-3d]"
          >
            <motion.img
              src={IMAGES.mango}
              alt="Amrapali mangoes"
              loading="lazy"
              style={{ x: a.x, y: a.y }}
              className="absolute left-0 top-4 h-[62%] w-[56%] rotate-[-5deg] rounded-[1.6rem] border-4 border-white object-cover shadow-2xl"
            />
            <motion.img
              src={IMAGES.turmeric}
              alt="Khandeshi turmeric"
              loading="lazy"
              style={{ x: b.x, y: b.y }}
              className="absolute right-0 top-0 h-[44%] w-[42%] rotate-[6deg] rounded-[1.6rem] border-4 border-white object-cover shadow-2xl"
            />
            <motion.img
              src={IMAGES.pureHoney}
              alt="Pure honey"
              loading="lazy"
              style={{ x: c.x, y: c.y }}
              className="absolute bottom-0 right-[4%] h-[52%] w-[54%] rotate-[3deg] rounded-[1.6rem] border-4 border-white object-cover shadow-[0_40px_70px_-20px_rgba(18,48,31,0.6)]"
            />
            <Seal text="Kushai Naturals · Jalgaon · Farm Direct · " className="absolute -left-2 bottom-2 h-32 w-32 sm:h-36 sm:w-36" />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Story ---------- */
export function Story() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotY = useTransform(scrollYProgress, [0, 0.5, 1], [-28, 0, 28]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const principles = [
    ["01", "pr1Title", "pr1Sub"],
    ["02", "pr2Title", "pr2Sub"],
    ["03", "pr3Title", "pr3Sub"],
  ];

  return (
    <section ref={ref} id="story" className="relative overflow-hidden bg-cream-2 py-24 sm:py-32">
      <div className="honeycomb-dark pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-md [perspective:1200px]">
          <motion.div style={{ rotateY: rotY, y }} className="relative [transform-style:preserve-3d]">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-honey/40 to-leaf/30 blur-2xl" />
            <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-white shadow-[0_50px_90px_-30px_rgba(18,48,31,0.6)]">
              <img src={IMAGES.pureHoney} alt="Kushai Pure Honey family packs" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-[14%] text-center font-display text-4xl font-semibold leading-tight text-cream drop-shadow-lg">
                <Html k="storyCircle" className="[&_b]:text-honey [&_b]:italic" />
              </div>
            </div>
            <Seal text="Pure · Natural · Rooted in Farming · Pure · " className="absolute -right-4 -top-4 h-28 w-28 [transform:translateZ(60px)] sm:-right-8 sm:h-36 sm:w-36" />
            <div className="floaty absolute -bottom-6 left-0 rounded-2xl bg-forest-deep px-5 py-3 text-xs font-extrabold tracking-[0.18em] text-honey-light shadow-2xl [transform:translateZ(80px)]">
              {t("storyBadge")}
            </div>
          </motion.div>
        </div>

        <div>
          <Reveal>
            <Eyebrow k="storyEyebrow" dark />
            <h2 className="display on-light mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)] text-forest">
              <Html k="storyTitle" />
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-7 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              <T k="storyP1" />
            </p>
            <p>
              <T k="storyP2" />
            </p>
          </Reveal>
          <div className="mt-9 space-y-4 [perspective:1200px]">
            {principles.map(([n, h, s], i) => (
              <Reveal key={n} delay={0.1 * i} rotate={-8} x={-30}>
                <Tilt className="flex items-center gap-5 rounded-2xl border border-forest/10 bg-white/80 p-5 shadow-lg shadow-forest/5" max={5} scale={1.02}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-forest-soft font-display text-xl font-bold text-honey-light shadow-lg [transform:translateZ(30px)]">
                    {n}
                  </span>
                  <p>
                    <b className="block font-display text-xl text-forest">{t(h)}</b>
                    <small className="mt-1 block text-sm text-ink/65">{t(s)}</small>
                  </p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Values ---------- */
export function Values() {
  const { t } = useLang();
  const vals = [
    { icon: "✳", titleKey: "v1Title", descKey: "v1Desc", img: VALUE_IMAGES.transparency, grad: "from-honey-light to-honey", alt: "Clear glass jars of natural honey, turmeric and chilli spice" },
    { icon: "⌂", titleKey: "v2Title", descKey: "v2Desc", img: VALUE_IMAGES.farming, grad: "from-[#8fd16f] to-leaf", alt: "Freshly harvested Amrapali mangoes and turmeric in a Maharashtra orchard" },
    { icon: "♡", titleKey: "v3Title", descKey: "v3Desc", img: VALUE_IMAGES.direct, grad: "from-[#ff9d84] to-chilli", alt: "Natural honey jar and kraft spice pouches ready for doorstep order" },
  ];
  return (
    <section className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      <div className="honeycomb pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-honey/12 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="max-w-2xl">
          <Eyebrow k="valEyebrow" />
          <h2 className="display mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)]">
            <Html k="valTitle" />
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3 [perspective:1400px]">
          {vals.map((v, i) => (
            <Reveal key={v.titleKey} delay={i * 0.12}>
              <Tilt
                glare={false}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-honey/30 bg-[#0b2316] p-4 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.75)]"
                max={9}
              >
                <div className="pop relative aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] ring-1 ring-honey/30">
                  <img
                    src={v.img}
                    alt={v.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    aria-hidden
                    className={`absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${v.grad} text-lg font-bold text-forest-deep shadow-lg`}
                  >
                    {v.icon}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-6 [transform:translateZ(26px)]">
                  <h3 className="font-display text-2xl font-semibold text-cream">{t(v.titleKey)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/80">{t(v.descKey)}</p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <Html k="certNote" as="p" className="max-w-4xl rounded-2xl border border-honey/25 bg-[#081a10] p-5 text-sm leading-relaxed text-cream/80 [&_b]:text-honey-light" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const { t } = useLang();
  const rows = [
    { icon: "⌖", label: "lblAddress", body: <Html k="valAddress" />, link: MAPS_LINK, linkKey: "linkMaps" },
    { icon: "✆", label: "lblPhone", body: <>{PHONE_DISPLAY}</>, link: WA_LINK, linkKey: "linkMsg" },
    { icon: "▤", label: "lblCatalog", body: <T k="valCatalog" />, link: WA_CATALOG, linkKey: "linkCatalog" },
  ];
  return (
    <section id="contact" className="grain relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(244,168,29,0.25),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(90,154,63,0.25),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <Eyebrow k="cntEyebrow" />
          <h2 className="display mt-5 text-[clamp(2.4rem,5.5vw,4.6rem)]">
            <Html k="cntTitle" />
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/75 sm:text-lg">
            <T k="cntLead" />
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-honey mt-9">
            <T k="cntBtn" /> <span aria-hidden>↗</span>
          </a>
          <p className="mt-6 text-xs font-semibold tracking-widest text-cream/50">FSSAI Lic. {FSSAI}</p>
        </Reveal>
        <div className="space-y-5 [perspective:1200px]">
          {rows.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.12} x={40} rotate={-6}>
              <Tilt className="flex items-start gap-5 rounded-[1.6rem] border border-honey/25 bg-white/[0.08] p-6" max={7}>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-honey-light to-honey text-2xl text-forest-deep shadow-xl [transform:translateZ(45px)]">
                  {r.icon}
                </span>
                <div className="[transform:translateZ(24px)]">
                  <small className="text-[0.68rem] font-extrabold tracking-[0.2em] text-honey">{t(r.label)}</small>
                  <p className="mt-1.5 text-base leading-relaxed text-cream">{r.body}</p>
                  <a href={r.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-bold text-honey-light underline-offset-4 hover:underline">
                    {t(r.linkKey)}
                  </a>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
