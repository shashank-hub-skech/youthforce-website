import { motion } from "framer-motion";

import industrial from "../assets/images/services/industrial.jpg";
import corporate from "../assets/images/services/corporate.jpg";
import campus from "../assets/images/services/campus.jpg";
import hotel from "../assets/images/services/hotel.jpg";
import residential from "../assets/images/services/residential.jpg";
import event from "../assets/images/services/event.jpg";
import vip from "../assets/images/services/vip.jpg";
import female from "../assets/images/services/female.jpg";

function Services() {
  const services = [
    {
      title: "Industrial Security",
      image: industrial,
      desc: "Security manpower for factories, warehouses, logistics hubs and industrial complexes.",
    },
    {
      title: "Corporate Security",
      image: corporate,
      desc: "Access control, visitor management and office security for business environments.",
    },
    {
      title: "Educational Campus Security",
      image: campus,
      desc: "Professional security for schools, colleges, hostels and educational institutions.",
    },
    {
      title: "Hotel Security",
      image: hotel,
      desc: "Guest-facing hospitality security with disciplined, professional deployment.",
    },
    {
      title: "Residential Security",
      image: residential,
      desc: "24x7 society and apartment security with verified uniformed guards.",
    },
    {
      title: "Event Security",
      image: event,
      desc: "Crowd control, event access management and VIP movement support.",
    },
    {
      title: "VIP Protection",
      image: vip,
      desc: "Executive and high-profile movement protection with trained personnel.",
    },
    {
      title: "Female Security Personnel",
      image: female,
      desc: "Security staffing for sensitive zones, institutions and female-specific access areas.",
    },
  ];

  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <span>Our Services</span>
        <h2>Comprehensive Security Solutions</h2>
        <p>
          Tailored security manpower solutions for every business environment.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            className="service-card"
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
            viewport={{ once: true }}
          >
            <img src={service.image} alt={service.title} />

            <div className="service-overlay">
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Services;