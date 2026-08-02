import logo from "../assets/images/youthforce-logo.png";
import { FaPhoneAlt } from "react-icons/fa";
import { useState } from "react";

function Navbar() {
  const [showContactModal, setShowContactModal] = useState(false);

  const handleCallNow = (e) => {
    e.preventDefault();
    setShowContactModal(true);
  };

  return (
    <>
      <nav className="navbar">
        {/* LEFT */}
        <div className="logo">
          <img src={logo} alt="Youthforce Logo" />
        </div>

        {/* CENTER */}
        <div className="nav-center">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#quote">Request Quote</a>
          <a href="#career">Career</a>
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          <button onClick={handleCallNow} className="call-btn">
            <FaPhoneAlt />
            Call Now
          </button>
        </div>
      </nav>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="modal-overlay" onClick={() => setShowContactModal(false)}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowContactModal(false)}>×</button>
            <h3>Get in Touch</h3>
            <div className="contact-options">
              <a href="tel:+919422313968" className="contact-link phone-link">
                <span className="label">📞 Call Us</span>
                <span className="number">+91 9422313968</span>
              </a>
              <a href="https://wa.me/919422313968" target="_blank" rel="noopener noreferrer" className="contact-link whatsapp-link">
                <span className="label">💬 WhatsApp</span>
                <span className="number">+91 9422313968</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;