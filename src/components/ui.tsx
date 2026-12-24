import { useRef, type CSSProperties, type ElementType, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import { motion } from "framer-motion";
import { useLang } from "../store";

/** Renders a translation containing inline HTML (<br>, <em>, <b>, <i>). */
export function Html({ k, as: Tag = "span", className, style }: { k: string; as?: ElementType; className?: string; style?: CSSProperties }) {
  const { t } = useLang();
  return <Tag className={className} style={style} dangerouslySetInnerHTML={{ __html: t(k) }} />;
}

export function T({ k }: { k: string }) {
  const { t } = useLang();
  return <>{t(k)}</>;
}

/** Scroll-reveal with a gentle 3D flip-up. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 56,
  rotate = -14,
  x = 0,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  rotate?: number;
  x?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, rotateX: rotate, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1100, transformOrigin: "50% 100%" }}
    >
      {children}
    </motion.div>
  );
}

/** Mouse-driven 3D tilt with moving glare. */
export function Tilt({
  children,
  className = "",
  max = 9,
  scale = 1.025,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  scale?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.classList.add("is-active");
    el.style.setProperty("--ry", `${(px - 0.5) * 2 * max}deg`);
    el.style.setProperty("--rx", `${-(py - 0.5) * 2 * max}deg`);
    el.style.setProperty("--s", String(scale));
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("is-active");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--s", "1");
  };

  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
      {glare && <span className="tilt-glare" />}
    </div>
  );
}

export function Eyebrow({ k, dark }: { k: string; dark?: boolean }) {
  return (
    <p className={`eyebrow ${dark ? "dark" : ""}`}>
      <T k={k} />
    </p>
  );
}
