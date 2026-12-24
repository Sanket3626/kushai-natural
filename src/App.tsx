import { useEffect } from "react";
import { StoreProvider } from "./store";
import { initSmoothScroll, scrollToTarget } from "./smooth";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { Combos, Products } from "./components/Shop";
import { Contact, Intro, Story, Values } from "./components/Sections";
import Footer from "./components/Footer";
import BasketDrawer from "./components/BasketDrawer";
import { FloatingWhatsApp, PointerAura, ScrollProgress, Toast } from "./components/Chrome";

export default function App() {
  useEffect(() => {
    const destroy = initSmoothScroll();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href") || "";
      if (hash.length < 1) return;
      e.preventDefault();
      scrollToTarget(hash);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      destroy();
    };
  }, []);

  return (
    <StoreProvider>
      <ScrollProgress />
      <PointerAura />
      <Header />
      <main>
        <Hero />
        <Intro />
        <Products />
        <Combos />
        <Story />
        <Values />
        <Contact />
      </main>
      <Footer />
      <BasketDrawer />
      <FloatingWhatsApp />
      <Toast />
    </StoreProvider>
  );
}
