import { motion } from "framer-motion";
import {
  FaSearch,
  FaClipboardList,
  FaUserShield,
  FaChartLine,
  FaSyncAlt,
} from "react-icons/fa";

function Process() {
  const steps = [
    {
      icon: <FaSearch />,
      title: "Risk Assessment",
      desc: "Site inspection, vulnerability review and operational security analysis.",
    },
    {
      icon: <FaClipboardList />,
      title: "Deployment Planning",
      desc: "Custom manpower deployment based on site risk and operational needs.",
    },
    {
      icon: <FaUserShield />,
      title: "Guard Selection & Training",
      desc: "Appropriate personnel deployment with role-based preparation.",
    },
    {
      icon: <FaChartLine />,
      title: "Monitoring & Reporting",
      desc: "Structured supervision, incident reporting and performance tracking.",
    },
    {
      icon: <FaSyncAlt />,
      title: "Continuous Review",
      desc: "Performance audits, replacement support and process refinement.",
    },
  ];

  return (
    <section className="process-section">
      <div className="section-heading">
        <span>Our Process</span>
        <h2>Structured Security Deployment Methodology</h2>
        <p>
          Disciplined execution from assessment to continuous operational support.
        </p>
      </div>

      <div className="process-timeline">
        {steps.map((step, index) => (
          <motion.div
            className="process-step"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="process-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Process;