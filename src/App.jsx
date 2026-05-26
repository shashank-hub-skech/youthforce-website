import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Strategy from "./components/Strategy";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Industries from "./components/Industries";
import Compliance from "./components/Compliance";
// import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { useEffect } from "react";
import Lenis from "lenis";

function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Strategy />
      <Services />
      <WhyChooseUs />
      <Industries />
      <Compliance />
      {/* <Gallery />*/}
      <Testimonials />
      <Process />
      <Contact />
      <WhatsAppFloat />
      <a
  href="https://wa.me/919422313968"
  className="floating-whatsapp"
  target="_blank"
  rel="noopener noreferrer"
>
  WhatsApp
</a>
      <Footer />
    </>
  );
}

export default App;
