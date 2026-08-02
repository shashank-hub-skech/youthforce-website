import "./App.css";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Stats from "./Components/Stats";
import Strategy from "./Components/Strategy";
import WhoWeAre from "./Components/WhoWeAre";
import ServicesWeOffer from "./Components/ServicesWeOffer";
import Compliance from "./Components/Compliance";
import Gallery from "./Components/Gallery";
import Testimonials from "./Components/Testimonials";
import Process from "./Components/Process";
import Contact from "./Components/Contact";
import Career from "./Components/Career";
import Footer from "./Components/Footer";
import WhatsAppFloat from "./Components/WhatsAppFloat";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <WhoWeAre />
      <Strategy />
      <ServicesWeOffer />
      <Compliance />
      <Gallery />
      <Testimonials />
      <Process />
      <Career />
      <Contact />
      <WhatsAppFloat />
      <Footer />
    </>
  );
}

export default App;
