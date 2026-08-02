import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  FaBuilding,
  FaSchool,
  FaShieldAlt,
  FaIndustry,
  FaHotel,
  FaHospital,
  FaWarehouse,
  FaUsers,
  FaTimes,
} from "react-icons/fa";

function ServicesWeOffer() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      icon: <FaBuilding />,
      title: "Corporate Offices",
      desc: "IT parks, office campuses, commercial buildings and business spaces.",
      details: {
        fullDesc: "Comprehensive security solutions for corporate environments including access control, visitor management, CCTV monitoring, and trained security personnel deployment.",
        features: [
          "24/7 Uniformed Guards",
          "Access Control & Entry Management",
          "Visitor Log & Credential Verification",
          "CCTV Surveillance Coordination",
          "Emergency Response Protocols",
        ],
        requirements: "Starting from 2-4 guards per shift"
      },
      color: "#3b82f6"
    },
    {
      id: 2,
      icon: <FaSchool />,
      title: "Educational Institutions",
      desc: "Schools, colleges, hostels, universities and campuses.",
      details: {
        fullDesc: "Specialized security for educational campuses with focus on student safety, perimeter protection, and staff coordination.",
        features: [
          "Campus Perimeter Patrolling",
          "Student Safety Monitoring",
          "Hostel & Dormitory Security",
          "Gate & Entry Point Management",
          "Emergency Evacuation Support",
        ],
        requirements: "Customized deployment based on campus size"
      },
      color: "#10b981"
    },
    {
      id: 3,
      icon: <FaShieldAlt />,
      title: "VIP Protection & Bouncer Service",
      desc: "Executive protection, high-profile movement security and event crowd management.",
      details: {
        fullDesc: "Professional VIP protection and bouncer services for corporate executives, high-profile individuals, and exclusive events.",
        features: [
          "Executive Movement Protection",
          "Threat Assessment & Planning",
          "Event Crowd Control",
          "Discreet Surveillance",
          "Emergency Evacuation Protocols",
        ],
        requirements: "Trained, certified personnel for specialized assignments"
      },
      color: "#dc2626"
    },
    {
      id: 4,
      icon: <FaIndustry />,
      title: "Manufacturing & Industrial",
      desc: "Factories, plants, production units and industrial complexes.",
      details: {
        fullDesc: "Robust security for industrial operations with asset protection, site perimeter management, and shift-based deployment.",
        features: [
          "Site Perimeter Security",
          "Asset & Equipment Protection",
          "Shift-based Deployment",
          "Access Point Management",
          "Incident Documentation",
        ],
        requirements: "4-12+ guards depending on facility size"
      },
      color: "#f59e0b"
    },
    {
      id: 5,
      icon: <FaHotel />,
      title: "Hotels & Hospitality",
      desc: "Hotels, resorts, guest properties and hospitality environments.",
      details: {
        fullDesc: "Guest-centric security solutions for hospitality venues with professional, courteous personnel trained in guest interaction.",
        features: [
          "Guest Safety & Comfort",
          "Professional Demeanor",
          "Lobby & Entry Management",
          "Emergency Response",
          "Lost & Found Coordination",
        ],
        requirements: "Professional personnel per shift"
      },
      color: "#8b5cf6"
    },
    {
      id: 6,
      icon: <FaHospital />,
      title: "Healthcare Facilities",
      desc: "Hospitals, clinics and patient-sensitive premises.",
      details: {
        fullDesc: "Specialized security for healthcare environments with sensitivity to patient care, medical protocols, and emergency preparedness.",
        features: [
          "Patient & Staff Safety",
          "Medical Protocol Compliance",
          "Emergency Department Support",
          "Visitor Management",
          "Discreet Presence",
        ],
        requirements: "Trained healthcare security personnel"
      },
      color: "#06b6d4"
    },
    {
      id: 7,
      icon: <FaWarehouse />,
      title: "Warehousing & Logistics",
      desc: "Storage hubs, logistics parks and supply chain environments.",
      details: {
        fullDesc: "Comprehensive warehousing security with inventory protection, perimeter management, and loading/unloading supervision.",
        features: [
          "Inventory Protection",
          "Loading/Unloading Supervision",
          "Vehicle & Cargo Monitoring",
          "Night Shift Patrols",
          "Damage & Loss Prevention",
        ],
        requirements: "8-15+ guards for 24/7 coverage"
      },
      color: "#ec4899"
    },
    {
      id: 8,
      icon: <FaUsers />,
      title: "Events & Gatherings",
      desc: "Crowd management, conferences, VIP movements and event security.",
      details: {
        fullDesc: "Professional event security including crowd control, VIP movement protection, and emergency management.",
        features: [
          "Crowd Control & Management",
          "Entry Point Security",
          "VIP Movement Protection",
          "Emergency Response",
          "Post-Event Coordination",
        ],
        requirements: "Customized team based on event size"
      },
      color: "#14b8a6"
    },
  ];

  return (
    <section className="services-offer-section" id="services">
      <div className="section-heading">
        <span>Our Expertise</span>
        <h2>Services We Offer</h2>
        <p>
          Industry-specific security solutions tailored to your operational needs
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            className="service-palette"
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
            onClick={() => setSelectedService(service)}
            whileHover={{ y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
            style={{ "--service-color": service.color }}
          >
            <div className="service-icon-wrapper">
              <div className="service-icon">{service.icon}</div>
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <div className="view-details-btn">View Details</div>
          </motion.div>
        ))}
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="service-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              className="service-modal"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedService(null)}
              >
                <FaTimes />
              </button>

              <div className="modal-content">
                {/* Left Side - Icon & Visual */}
                <div className="modal-visual">
                  <div
                    className="modal-icon-box"
                    style={{ backgroundColor: selectedService.color }}
                  >
                    <div className="modal-icon">{selectedService.icon}</div>
                  </div>
                  <h2>{selectedService.title}</h2>
                  <p className="modal-desc">{selectedService.details.fullDesc}</p>
                </div>

                {/* Right Side - Details & Enquiry */}
                <div className="modal-details">
                  <h3>Service Features</h3>
                  <ul className="features-list">
                    {selectedService.details.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className="check-mark">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="requirements-box">
                    <p className="requirements-label">Recommended Deployment:</p>
                    <p className="requirements-text">
                      {selectedService.details.requirements}
                    </p>
                  </div>

                  <form className="enquiry-form">
                    <input type="text" placeholder="Your Name" required />
                    <input type="email" placeholder="Email Address" required />
                    <input type="tel" placeholder="Phone Number" required />
                    <input type="text" placeholder="Company Name" required />
                    <textarea
                      placeholder="Tell us about your requirement..."
                      rows="3"
                    ></textarea>
                    <button type="submit" className="enquiry-btn">
                      Send Enquiry
                    </button>
                  </form>

                  <div className="contact-info-modal">
                    <p>
                      <strong>Quick Contact:</strong>
                    </p>
                    <a href="tel:+919422313968">📞 +91 9422313968</a>
                    <a href="https://wa.me/919422313968" target="_blank" rel="noopener noreferrer">
                      💬 WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ServicesWeOffer;
