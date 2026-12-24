import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Html, T } from "./ui";
import { IMAGES, WA_CATALOG } from "../data";
import { useLang } from "../store";

const HeroScene = lazy(() => import("./HeroScene"));

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 50, rotateX: -35 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLang();
  const [webgl, setWebgl] = useState(true);
  const onFail = useCallback(() => setWebgl(false), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const stageRot = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={ref} id="home" className="grain relative overflow-hidden bg-forest-deep text-cream">
      {/* atmosphere */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(244,168,29,0.28),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(90,154,63,0.3),transparent_55%),linear-gradient(180deg,#0a1f14,#12301f)]" />
        <div className="honeycomb absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
        <div className="floaty absolute -left-20 top-24 h-72 w-72 rounded-full bg-leaf/25 blur-3xl" />
        <div className="floaty absolute right-0 top-0 h-80 w-80 rounded-full bg-honey/20 blur-3xl [animation-delay:-3s]" />
      </motion.div>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[22vw] font-bold leading-none tracking-tighter text-white/[0.035]"
      >
        KUSHAI
      </span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-24 pt-12 lg:min-h-[calc(100vh-110px)] lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:pt-8">
        <motion.div style={{ y: copyY }} variants={container} initial="hidden" animate="show" className="relative z-10 [perspective:1000px]">
          <motion.p variants={item} className="eyebrow">
            <T k="heroEyebrow" />
          </motion.p>
          <motion.h1
            variants={item}
            className="display mt-6 text-[clamp(2.8rem,7.2vw,5.9rem)] text-cream [transform-origin:0_100%]"
          >
            <Html k="heroTitle" />
          </motion.h1>
          <motion.p variants={item} className="mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            <T k="heroText" />
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a href="#products" className="btn btn-honey">
              <T k="heroCta1" /> <span aria-hidden>→</span>
            </a>
            <a href={WA_CATALOG} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <T k="heroCta2" /> <span aria-hidden>↗</span>
            </a>
          </motion.div>
          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-cream/85">
            {["heroPt1", "heroPt2", "heroPt3"].map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-honey shadow-[0_0_12px_2px_rgba(244,168,29,0.8)]" />
                {t(k).replace(/^●\s*/, "")}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* 3D stage */}
        <motion.div
          style={{ y: stageY, scale: stageScale, rotateX: stageRot, transformPerspective: 1200 }}
          initial={{ opacity: 0, scale: 0.85, rotateY: 25 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
          id="hero3dStage"
          aria-label="Interactive 3D Kushai Naturals Harvest Visual"
        >
          <div className="relative mx-auto aspect-[1/1.04] w-full max-w-[560px] overflow-hidden rounded-[2.2rem] border border-honey/25 bg-[radial-gradient(circle_at_50%_45%,rgba(244,168,29,0.22),rgba(10,31,20,0.35)_70%)] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8),inset_0_0_80px_rgba(244,168,29,0.08)] backdrop-blur-sm">
            {webgl ? (
              <Suspense fallback={null}>
                <HeroScene photo={IMAGES.naturalHoney} onFail={onFail} />
              </Suspense>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <img src={IMAGES.naturalHoney} alt="Kushai Naturals Pure Natural Honey glowing jar" className="floaty h-[72%] rounded-3xl border-4 border-honey object-cover shadow-2xl" />
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
              <span className="glass rounded-full px-4 py-2 text-[0.68rem] font-bold tracking-[0.16em] text-cream">
                ✦ <T k="hudBrand" />
              </span>
              <span className="glass rounded-full px-4 py-2 text-[0.68rem] font-semibold text-cream/90">
                <T k="hudFresh" />
              </span>
            </div>

            <span className="floaty pointer-events-none absolute right-3 top-[40%] rounded-full bg-gradient-to-br from-honey-light to-honey px-4 py-2 text-xs font-extrabold text-forest-deep shadow-xl [--r:-6deg] sm:right-5">
              <T k="hudFloatBadge" />
            </span>

            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-2xl bg-gradient-to-t from-forest-deep/90 to-transparent p-3 pt-8">
              <div>
                <strong className="block font-display text-base text-cream sm:text-lg">
                  <T k="hudTitle" />
                </strong>
                <small className="text-xs text-honey-light">
                  <T k="hudSub" />
                </small>
              </div>
              <div className="shrink-0 rounded-full bg-black/30 px-3 py-1.5 text-[0.7rem] font-bold text-cream/90">
                <T k="hudDrag" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-honey/50 pt-2">
          <span className="h-2 w-1 animate-bounce rounded-full bg-honey" />
        </div>
      </motion.div>

      {/* marquee band */}
      <div className="marquee relative overflow-hidden border-y border-forest-deep/20 bg-gradient-to-r from-honey via-honey-light to-honey py-4 text-forest-deep">
        <div className="marquee-track font-display text-lg font-semibold tracking-[0.18em] whitespace-nowrap sm:text-xl">
          <Html k="heroBand" className="shrink-0 px-8" />
          <Html k="heroBand" className="shrink-0 px-8" />
          <Html k="heroBand" className="shrink-0 px-8" />
          <Html k="heroBand" className="shrink-0 px-8" />
        </div>
      </div>
    </section>
  );
}
