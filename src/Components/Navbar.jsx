import logo from "../assets/images/youthforce-logo.png";
import { FaPhoneAlt } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="logo">
        <img src={logo} alt="Youthforce Logo" />
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#industries">Industries</a>
        <a href="#about">About</a>
        <a href="#quote">Request Quote</a>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <a href="tel:+919422313968" className="call-btn">
          <FaPhoneAlt />
          Call Now
        </a>
      </div>
    </nav>
  );
}

export default Navbar;