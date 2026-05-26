import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaFileInvoice,
  FaUserCheck,
  FaClipboardCheck,
} from "react-icons/fa";

function Compliance() {
  const complianceItems = [
    "PSARA Licensed Security Agency",
    "ESIC Compliant",
    "EPFO Compliant",
    "GST Registered",
    "Labour Law Compliance",
    "Police Verified Personnel",
    "Background Verified Staff",
    "Insured Operations Coverage",
  ];

  const icons = [
    <FaShieldAlt />,
    <FaFileInvoice />,
    <FaClipboardCheck />,
    <FaFileInvoice />,
    <FaClipboardCheck />,
    <FaUserCheck />,
    <FaUserCheck />,
    <FaShieldAlt />,
  ];

  return (
    <section className="compliance-section">
      <div className="section-heading">
        <span>Compliance & Trust</span>
        <h2>Built on Compliance. Driven by Accountability.</h2>
        <p>
          Structured, legally compliant security operations for corporates,
          institutions and industrial environments.
        </p>
      </div>

      <div className="compliance-grid">
        {complianceItems.map((item, index) => (
          <motion.div
            className="compliance-card"
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <div className="compliance-icon">{icons[index]}</div>
            <h3>{item}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Compliance;