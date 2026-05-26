import heroVideo from "../assets/videos/hero-video.mp4";
import { motion } from "framer-motion";
import { FaShieldAlt, FaClock, FaUserCheck } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="hero-overlay">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Securing People. Protecting Operations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            PSARA Certified Security & Facility Management Partner for
            Corporates, Institutions & Industries Across Maharashtra
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <a href="#quote" className="primary-btn">
              Request Security Assessment
            </a>

            <a href="#services" className="secondary-btn">
              Explore Services
            </a>
          </motion.div>

          <motion.div
            className="trust-badges"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div>
              <FaShieldAlt />
              PSARA Certified
            </div>

            <div>
              <FaClock />
              24x7 Monitoring
            </div>

            <div>
              <FaUserCheck />
              Verified Guards
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;