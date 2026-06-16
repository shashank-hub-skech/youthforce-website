import { motion } from "framer-motion";

function Stats() {
  const stats = [
    { number: "20", suffix: "+", label: "Years of Excellence" },
    { number: "1000", suffix: "+", label: "Security Personnel" },
    { number: "70", suffix: "+", label: "Active Clients" },
    { number: "110", suffix: "+", label: "Active Sites" },
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {stats.map((item, index) => (
          <motion.div
            className="stat-card"
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h2>
              {item.number}
              {item.suffix}
            </h2>
            <p>{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Stats;