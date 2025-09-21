import Hero from "./components/Hero";
import Features from "./components/Features";
import Plans from "./components/Plans";
import Contact from "./components/Contact";

import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Hero />
      <Features />
      <Plans />
      <Contact />
      <Footer/>
    </main>
  );
}
