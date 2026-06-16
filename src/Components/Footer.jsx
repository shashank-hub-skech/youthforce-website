import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* COLUMN 1 */}
        <div className="footer-column">
          <h3>Youthforce</h3>
          <p>
            Professional security and facility management solutions built on
            discipline, compliance and operational excellence.
          </p>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#quote">Request Quote</a>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-column">
          <h4>Services</h4>
          <a href="#services">Industrial Security</a>
          <a href="#services">Corporate Security</a>
          <a href="#services">Campus Security</a>
          <a href="#services">Hotel Security</a>
        </div>

        {/* COLUMN 4 */}
        <div className="footer-column">
          <h4>Contact</h4>

          <div className="footer-contact">
            <FaPhoneAlt />
            +91 9422313968
          </div>

          <div className="footer-contact">
            <FaWhatsapp />
            WhatsApp Support
          </div>

          <div className="footer-contact">
            <FaEnvelope />
            youthforceindia@gmail.com
          </div>

          <div className="footer-contact">
            <FaMapMarkerAlt />
            Youth Force Security Services I Pvt. Ltd. 
              1St Floor Imperial Building,
              Raj Nagar, Opp national Fire College,
              Nagpur, Maharashtra
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Youthforce. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;