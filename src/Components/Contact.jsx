import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section" id="quote">
      <div className="contact-container">
        {/* LEFT */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">Request Consultation</span>

          <h2>Let’s Secure Your Operations.</h2>

          <p>
            Connect with Youthforce for professional security manpower,
            deployment planning and facility support solutions tailored to
            your operational needs.
          </p>

          <div className="contact-details">
            <div>
              <FaPhoneAlt />
              +91 9422313968
            </div>

            <div>
              <FaWhatsapp />
              WhatsApp Support
            </div>

            <div>
              <FaEnvelope />
              youthforceindia@gmail.com
            </div>

            <div>
              <FaMapMarkerAlt />
              Youth Force Security Services I Pvt. Ltd. 
              1St Floor Imperial Building,
              Raj Nagar, Opp national Fire College,
              Nagpur, Maharashtra
            </div>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.form
          className="quote-form"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Company Name" />
          <input type="text" placeholder="Location" />
          <input type="text" placeholder="Requirement Type" />
          <input type="number" placeholder="Number of Guards Required" />
          <input type="text" placeholder="Shift Requirement" />
          <input type="email" placeholder="Email Address" />
          <input type="tel" placeholder="Phone Number" />
          <textarea
            rows="5"
            placeholder="Tell us about your requirement"
          ></textarea>

          <button type="submit">Request Security Assessment</button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;