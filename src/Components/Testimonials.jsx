import { motion } from "framer-motion";

function Testimonials() {
  const testimonials = [
    {
      name: "Corporate Admin Head",
      company: "Leading Manufacturing Client",
      text: "Youthforce has consistently delivered disciplined manpower, quick replacement support and professional supervision.",
    },
    {
      name: "Facility Manager",
      company: "Hospitality Client",
      text: "Reliable deployment, professional conduct and excellent responsiveness during operational requirements.",
    },
    {
      name: "Institution Administrator",
      company: "Educational Campus",
      text: "Strong campus security presence with disciplined personnel and effective incident handling.",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="section-heading">
        <span>Client Trust</span>
        <h2>What Our Clients Say</h2>
        <p>
          Trusted by institutions, corporates and operational environments.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <motion.div
            className="testimonial-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <p>"{item.text}"</p>
            <h3>{item.name}</h3>
            <span>{item.company}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;