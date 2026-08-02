import { motion } from "framer-motion";

import heroImage from "../assets/images/hero-security.png";
import teamImage from "../assets/images/Who We Are.png";
import strategyImage from "../assets/images/startegy-security.jpeg";
import heroVideo from "../assets/videos/Hero-video.mp4";
import corporate from "../assets/images/services/corporate.svg";
import industrial from "../assets/images/services/industrial.svg";
import campus from "../assets/images/services/campus.svg";
import hotel from "../assets/images/services/hotel.svg";
import residential from "../assets/images/services/residential.svg";
import event from "../assets/images/services/event.svg";
import vip from "../assets/images/services/vip.svg";
import female from "../assets/images/services/female.svg";

function Gallery() {
  const images = [
    {
      id: 1,
      kind: "image",
      src: heroImage,
      title: "Corporate Security Deployment",
      meta: "Access control, patrols and disciplined site presence.",
      className: "wide tall",
    },
    {
      id: 2,
      kind: "video",
      src: heroVideo,
      title: "Live Operations",
      meta: "Real-time movement, response readiness and 24/7 monitoring.",
      className: "wide tall",
    },
    {
      id: 3,
      kind: "image",
      src: teamImage,
      title: "Training Academy",
      meta: "Verified guards trained before deployment.",
      className: "medium",
    },
    {
      id: 4,
      kind: "image",
      src: strategyImage,
      title: "Risk Strategy",
      meta: "Site mapping, SOPs and operational planning.",
      className: "medium",
    },
    {
      id: 5,
      kind: "service",
      src: industrial,
      title: "Industrial Sites",
      meta: "Perimeter security and asset protection.",
      className: "small",
    },
    {
      id: 6,
      kind: "service",
      src: corporate,
      title: "Corporate Offices",
      meta: "Visitor management and executive safety.",
      className: "small",
    },
    {
      id: 7,
      kind: "service",
      src: campus,
      title: "Campus Security",
      meta: "Student safety and entry-point control.",
      className: "small",
    },
    {
      id: 8,
      kind: "service",
      src: hotel,
      title: "Hospitality",
      meta: "Guest-facing disciplined deployment.",
      className: "small",
    },
    {
      id: 9,
      kind: "service",
      src: residential,
      title: "Residential",
      meta: "24/7 society and apartment security.",
      className: "small",
    },
    {
      id: 10,
      kind: "service",
      src: event,
      title: "Events",
      meta: "Crowd control and VIP movement.",
      className: "small",
    },
    {
      id: 11,
      kind: "service",
      src: vip,
      title: "VIP Protection",
      meta: "Executive movement and close protection.",
      className: "small",
    },
    {
      id: 12,
      kind: "service",
      src: female,
      title: "Female Personnel",
      meta: "Sensitive-zone staffing and support.",
      className: "small",
    },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="section-heading">
        <span>Operational Gallery</span>
        <h2>Security Operations in Action</h2>
        <p>
          Real deployments, trained teams and controlled operational environments
          presented in a premium editorial gallery.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <motion.article
            className={`gallery-card ${img.className}`}
            key={img.id}
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.045, duration: 0.55 }}
            viewport={{ once: true, amount: 0.18 }}
            whileHover={{ y: -7 }}
          >
            {img.kind === "video" ? (
              <div className="gallery-media">
                <video autoPlay muted loop playsInline>
                  <source src={img.src} type="video/mp4" />
                </video>
              </div>
            ) : img.kind === "service" ? (
              <div className="gallery-media service-visual">
                <img src={img.src} alt="" aria-hidden="true" />
              </div>
            ) : (
              <div className="gallery-media">
                <img src={img.src} alt={img.title} />
              </div>
            )}

            <div className="gallery-overlay">
              <span>{img.kind === "service" ? "Service Focus" : "Field View"}</span>
              <h3>{img.title}</h3>
              <p>{img.meta}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
