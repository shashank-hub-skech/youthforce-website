import { motion } from "framer-motion";
import strategyImage from "../assets/images/strategy-security.jpg";

function Strategy() {
  return (
    <section className="strategy-section">
      <div className="strategy-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="strategy-content"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">Security Intelligence</span>

          <h2>Security Strategy Built Around Your Risk.</h2>

          <p>
            Every property has unique vulnerabilities. Youthforce designs
            security deployment strategies based on operational realities,
            threat exposure, access points, and manpower accountability.
          </p>

          <div className="strategy-points">
            <div>Threat Assessment & Risk Mapping</div>
            <div>Access Control Planning</div>
            <div>Visitor Monitoring Protocols</div>
            <div>Emergency Response Strategy</div>
            <div>Incident Escalation Matrix</div>
            <div>Guard Deployment Optimization</div>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="strategy-image"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img src={strategyImage} alt="Security Strategy" />
        </motion.div>
      </div>
    </section>
  );
}

export default Strategy;