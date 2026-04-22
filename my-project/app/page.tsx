import Hero from "./components/sections/hero";
import Proof from "./components/sections/Proof";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import Gallery from "./components/sections/Gallery";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import About from "./components/sections/About";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Proof />
      <Services />
      <Process />
      <Gallery />
      <WhyChooseUs />
      <About />
      <FAQ />
      <Contact />
    </main>
  );
}
