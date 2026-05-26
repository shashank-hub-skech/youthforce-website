import { motion } from "framer-motion";

function WhyChooseUs() {
  const comparisons = [
    {
      parameter: "Guard Verification",
      ordinary: "Basic / Limited",
      youthforce: "Police Verified Personnel",
    },
    {
      parameter: "Training Standards",
      ordinary: "Basic Orientation",
      youthforce: "Structured Security Training",
    },
    {
      parameter: "Monitoring",
      ordinary: "Reactive",
      youthforce: "24x7 Operational Supervision",
    },
    {
      parameter: "Replacement Support",
      ordinary: "Delayed Response",
      youthforce: "Immediate Backup Deployment",
    },
    {
      parameter: "Reporting",
      ordinary: "Manual / Inconsistent",
      youthforce: "Structured SOP Reporting",
    },
    {
      parameter: "Compliance",
      ordinary: "Variable",
      youthforce: "PSARA / ESIC / EPFO Compliant",
    },
  ];

  return (
    <section className="why-section">
      <div className="section-heading">
        <span>Why Choose Youthforce</span>
        <h2>Operational Excellence Over Conventional Security</h2>
        <p>
          We deliver structured security operations, not just manpower deployment.
        </p>
      </div>

      <motion.div
        className="comparison-table"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="comparison-header">
          <div>Parameter</div>
          <div>Ordinary Agency</div>
          <div>Youthforce</div>
        </div>

        {comparisons.map((item, index) => (
          <div className="comparison-row" key={index}>
            <div>{item.parameter}</div>
            <div>{item.ordinary}</div>
            <div>{item.youthforce}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default WhyChooseUs;