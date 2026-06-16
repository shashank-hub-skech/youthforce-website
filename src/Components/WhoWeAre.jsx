import { motion } from "framer-motion";
import teamImage from "../assets/images/Who We Are.png";

function WhoWeAre() {
  return (
    <section className="who-we-are-section" id="about">
      <div className="section-inner">
        <div className="about-grid">
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              className="about-heading-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="section-eyebrow">— Who We Are —</div>
              <h2>20 Years of Protecting What Matters Most</h2>
            </motion.div>
            <p className="about-text-justify">
              Established in 2003, Youthforce Security Services (I) Pvt. Ltd. is a
              government-approved, certified security firm headquartered in Nagpur,
              Maharashtra. We operate across Central India serving 70+ active clients
              with 300+ deployed guards.
            </p>
            <p className="about-text-justify">
              Our strength lies in documentation, discipline, and accountability —
              rigorous training through the Youth Force Security Academy, SOPs for
              every site category, and a field operations structure that ensures
              nothing slips through the gaps.
            </p>

            <div className="about-pillars">
              <motion.div
                className="pillar"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                <div className="pillar-content">
                  <h4>Youth Force Security Academy</h4>
                  <p>
                    At our in-house training facility we train every guard to
                    industry standards before deployment.
                  </p>
                </div>
              </motion.div>
              <motion.div
                className="pillar"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                <div className="pillar-content">
                  <h4>Verified &amp; Compliant</h4>
                  <p>
                    PF, ESIC, and labour law compliant. Guards are background-
                    verified and medically fit before being assigned to your site.
                  </p>
                </div>
              </motion.div>
              <motion.div
                className="pillar"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, scale: 1.01 }}
              >
                <div className="pillar-content">
                  <h4>SOP-Driven Operations</h4>
                  <p>
                    Every site category has a dedicated Standard Operating Procedure
                    — from construction sites to hospitality properties.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="about-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              className="about-photo-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <img src={teamImage} alt="Youthforce security team" className="about-photo" />
            </motion.div>

            <motion.div
              className="about-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
            >
              <div className="about-card-title">Established</div>
              <div className="about-card-num">2003</div>
              <div className="about-card-body">
                One of Nagpur&apos;s longest-standing private security firms — with
                a reputation built over two decades of client trust.
              </div>
            </motion.div>

            <motion.div
              className="about-card commitment-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
            >
              <div className="about-card-title">Our Commitment</div>
              <div className="about-card-body about-quote about-text-justify">
                “Security is not just about guards — it is about responsibility,
                discipline, and accountability. Our goal is simple: reduce client
                risk, prevent internal loss, and ensure complete peace of mind.”
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAre;
