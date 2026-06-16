import "./App.css";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Stats from "./Components/Stats";
import Strategy from "./Components/Strategy";
import Services from "./Components/Services";
import WhoWeAre from "./Components/WhoWeAre";
import Industries from "./Components/Industries";
import Compliance from "./Components/Compliance";
// import Gallery from "./Components/Gallery";
import Testimonials from "./Components/Testimonials";
import Process from "./Components/Process";
import Contact from "./Components/Contact";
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
      <Services />
      <Industries />
      <Compliance />
      {/* <Gallery />*/}
      <Testimonials />
      <Process />
      <Contact />
      <WhatsAppFloat />
      <Footer />
    </>
  );
}

export default App;
