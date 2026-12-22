import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import BeforeAfter from "./components/BeforeAfter";
import Process from "./components/Process";
import Advantages from "./components/Advantages";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useRevealObserver } from "./components/ui";

export default function App() {
  const [preset, setPreset] = useState<{ id: string; n: number } | null>(null);
  useRevealObserver();

  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <Header />
      <main>
        <Hero />
        <About />
        <Services onBook={(id) => setPreset((p) => ({ id, n: (p?.n ?? 0) + 1 }))} />
        <Portfolio />
        <BeforeAfter />
        <Process />
        <Advantages />
        <Reviews />
        <Contact preset={preset} />
      </main>
      <Footer />
    </div>
  );
}
