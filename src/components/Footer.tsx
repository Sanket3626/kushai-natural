import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Brand } from "./Header";
import { T } from "./ui";
import { FSSAI, PHONE_DISPLAY, WA_CATALOG, WA_LINK } from "../data";
import { lockScroll } from "../smooth";

function PrivacyModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    lockScroll(true);
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", k);
    };
  }, [onClose]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-deep/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Privacy notice"
    >
      <motion.div
        initial={{ opacity: 0, rotateX: -25, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        exit={{ opacity: 0, rotateX: 20, y: 30 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        style={{ transformPerspective: 1000 }}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream p-8 text-ink shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow dark">Website information</p>
            <h3 className="display mt-3 text-4xl text-forest">Privacy notice</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-xl text-cream">
            ×
          </button>
        </div>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/80">
          <p>
            This website is an informational product catalogue for <b>Kushai Naturals</b>. It does not collect or store customer accounts, payment card details, health information or online payments.
          </p>
          <h4 className="font-display text-lg text-forest">WhatsApp enquiries and order basket</h4>
          <p>
            When you add items to your Order Basket or click a product enquiry or WhatsApp link, your browser prepares a message and opens WhatsApp. The website itself does not save your order basket or personal entries on any server; only your chosen language preference is stored locally in your browser. WhatsApp processes messages according to its own terms and privacy policy.
          </p>
          <h4 className="font-display text-lg text-forest">Information you choose to share</h4>
          <p>Please do not send passwords, payment card details, identity documents or other sensitive personal information in a product enquiry. Share only the contact and delivery information needed to respond to your order request.</p>
          <h4 className="font-display text-lg text-forest">Product orders</h4>
          <p>A WhatsApp enquiry is not an accepted order. Kushai Naturals must confirm availability, final price, pack size, delivery area and charges directly with you. Payment is not processed on this website.</p>
          <h4 className="font-display text-lg text-forest">External links</h4>
          <p>This website links to WhatsApp and Google Maps. Those services have their own privacy practices, which apply when you use them.</p>
          <h4 className="font-display text-lg text-forest">Contact</h4>
          <p>
            For questions about this notice, contact Kushai Naturals at {PHONE_DISPLAY} on{" "}
            <a className="font-bold text-leaf underline" href={WA_LINK} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            .
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Footer() {
  const [privacy, setPrivacy] = useState(false);
  return (
    <footer className="relative overflow-hidden bg-[#06150d] pt-16 text-cream/80">
      <div className="honeycomb pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(0deg,black,transparent)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 pb-10 md:flex-row md:items-center">
        <Brand />
        <p className="max-w-sm font-display text-lg italic text-honey-light">
          <T k="footerTag" />
        </p>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          <a href="#products" className="hover:text-honey">
            <T k="navProducts" />
          </a>
          <a href="#combos" className="hover:text-honey">
            <T k="navCombos" />
          </a>
          <a href="#story" className="hover:text-honey">
            <T k="navStory" />
          </a>
          <button type="button" onClick={() => setPrivacy(true)} className="font-semibold hover:text-honey">
            <T k="footerPrivacy" />
          </button>
          <a href={WA_CATALOG} target="_blank" rel="noopener noreferrer" className="hover:text-honey">
            <T k="footerCatalog" />
          </a>
        </nav>
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-honey/15 px-5 py-5 text-xs text-cream/60 sm:flex-row">
        <span>
          © {new Date().getFullYear()} <T k="footerRights" />
        </span>
        <span>
          <T k="footerPlace" />
        </span>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-10 text-[0.7rem] leading-relaxed text-cream/40">
        <T k="footerDisclaimer" /> · FSSAI Lic. {FSSAI}
      </div>
      <AnimatePresence>{privacy && <PrivacyModal onClose={() => setPrivacy(false)} />}</AnimatePresence>
    </footer>
  );
}
