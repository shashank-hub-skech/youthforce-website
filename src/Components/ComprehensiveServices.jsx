import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaBuilding,
  FaIndustry,
  FaHotel,
  FaHospital,
  FaHome,
  FaPartyhat,
  FaCrown,
  FaBriefcase,
  FaBroom,
  FaFireExtinguisher,
  FaCamera,
  FaCheck,
  FaSchool,
} from "react-icons/fa";

function ComprehensiveServices() {

  const serviceCategories = [
    {
      title: "Industrial Security",
      icon: <FaIndustry />,
      tagline: "Factory & Warehouse Protection",
    },
    {
      title: "Corporate Security",
      icon: <FaBuilding />,
      tagline: "Business Space Security",
    },
    {
      title: "Educational Institutions",
      icon: <FaSchool />,
      tagline: "Campus & Student Safety",
    },
    {
      title: "Hotels & Hospitality",
      icon: <FaHotel />,
      tagline: "Guest-Facing Protection",
    },
    {
      title: "Healthcare",
      icon: <FaHospital />,
      tagline: "Facility & Patient Safety",
    },
    {
      title: "Residential Security",
      icon: <FaHome />,
      tagline: "Community Protection",
    },
    {
      title: "Event Security",
      icon: <FaPartyhat />,
      tagline: "Crowd & VIP Management",
    },
    {
      title: "VIP Protection",
      icon: <FaCrown />,
      tagline: "Executive Movement",
    },
    {
      title: "Facility Management",
      icon: <FaBriefcase />,
      tagline: "Operations Support",
    },
    {
      title: "Housekeeping",
      icon: <FaBroom />,
      tagline: "Maintenance Services",
    },
    {
      title: "Fire & Safety",
      icon: <FaFireExtinguisher />,
      tagline: "Emergency Response",
    },
    {
      title: "Electronic Surveillance",
      icon: <FaCamera />,
      tagline: "CCTV & Monitoring",
    },
  ];

  const detailedServices = [
    {
      title: "Industrial Security",
      overview:
        "Safeguarding assets, personnel, and operations at factories, warehouses, and manufacturing units with round-the-clock vigilance.",
      scope: "Security personnel for factories, warehouses, logistics hubs, and industrial complexes with 24/7 coverage.",
      industries: "Manufacturing, Automotive, Pharmaceuticals, Food Processing, Heavy Equipment",
      benefits: [
        "Asset protection and loss prevention",
        "Employee safety and access control",
        "Shift-based specialized deployment",
        "Industrial-grade incident response",
      ],
      why: "Youthforce brings 20+ years of industrial security expertise with trained personnel specifically experienced in manufacturing environments.",
    },
    {
      title: "Corporate Security",
      overview:
        "All-round security for corporate offices, malls, and commercial establishments — protecting your operations 24/7.",
      scope: "Access control, visitor management, office security, and premises protection for business environments.",
      industries: "IT Parks, Corporate Offices, Commercial Buildings, Business Centers",
      benefits: [
        "Professional visitor management",
        "Access control and badging systems",
        "Parking and perimeter security",
        "Executive movement coordination",
      ],
      why: "Our corporate security personnel combine professionalism with operational discipline, trained to handle executive protection and high-security environments.",
    },
    {
      title: "Educational Institutions",
      overview:
        "Dedicated protection for schools, colleges, hostels and educational institutions with sensitivity and discipline.",
      scope: "Professional security for schools, colleges, hostels and educational campuses with age-appropriate protocols.",
      industries: "Schools, Colleges, Universities, Hostels, Training Centers",
      benefits: [
        "Campus perimeter security",
        "Access control for students and staff",
        "Emergency response protocols",
        "Sensitive incident handling",
      ],
      why: "Youthforce understands the unique requirements of educational environments, providing compassionate yet firm security coverage.",
    },
    {
      title: "Hotels & Hospitality",
      overview:
        "Guest-facing hospitality security with disciplined, professional deployment that maintains premium service standards.",
      scope: "Security operations for hotels, resorts, guest properties and hospitality establishments.",
      industries: "Hotels, Resorts, Guest Houses, Event Venues, Hospitality Chains",
      benefits: [
        "Guest experience preservation",
        "Discreet yet effective security",
        "Emergency and evacuation protocols",
        "VIP guest protection",
      ],
      why: "Our hospitality-trained security personnel excel at balancing professionalism with guest satisfaction in premium environments.",
    },
    {
      title: "Healthcare",
      overview:
        "Facility and patient safety protection for hospitals, clinics and healthcare premises with specialized training.",
      scope: "Security operations for hospitals, clinics, diagnostic centers and healthcare facilities.",
      industries: "Hospitals, Clinics, Diagnostic Centers, Nursing Homes, Medical Complexes",
      benefits: [
        "Patient and staff safety",
        "Access control for sensitive areas",
        "Emergency medical response coordination",
        "Confidentiality and privacy protection",
      ],
      why: "Youthforce's healthcare security personnel understand patient dignity and facility protocols in medical environments.",
    },
    {
      title: "Residential Security",
      overview:
        "24x7 society and apartment security with verified uniformed guards for complete peace of mind.",
      scope: "24x7 security coverage for housing societies, gated communities, and private residential properties.",
      industries: "Residential Societies, Apartment Complexes, Gated Communities, Villas",
      benefits: [
        "24/7 perimeter and gate security",
        "Visitor and parking management",
        "Emergency response availability",
        "Community peace of mind",
      ],
      why: "Youthforce provides the neighbourhood security presence that residents trust and depend on every single day.",
    },
    {
      title: "Event Security",
      overview:
        "Expert management for weddings, concerts, rallies and corporate events — ensuring safety and smooth crowd control.",
      scope: "Crowd control, event access management, VIP movement support and emergency protocols for large-scale events.",
      industries: "Weddings, Concerts, Corporate Events, Political Rallies, Sports Events, Conferences",
      benefits: [
        "Crowd flow management",
        "Access control and credentials",
        "VIP movement coordination",
        "Real-time incident response",
      ],
      why: "With expertise in events of all sizes, Youthforce ensures your event runs smoothly while maintaining top-tier security.",
    },
    {
      title: "VIP Protection",
      overview:
        "Armed escorts, personal bodyguards, and threat prevention for celebrities, VIPs and VVIPs — with total discretion.",
      scope: "Executive and high-profile movement protection with trained personnel for VIP clients.",
      industries: "Corporate Executives, Government Officials, Celebrities, Business Leaders, Diplomats",
      benefits: [
        "Close protection and escorts",
        "Threat assessment and prevention",
        "Confidential operations",
        "Emergency response capability",
      ],
      why: "Youthforce's VIP protection teams combine tactical expertise with complete discretion, trusted by India's most prominent personalities.",
    },
    {
      title: "Facility Management",
      overview:
        "Comprehensive operations support including maintenance, utilities management and building operations.",
      scope: "Facility operations, maintenance coordination, utilities management and building upkeep.",
      industries: "Commercial Buildings, Office Complexes, Industrial Plants, Hospitality Properties",
      benefits: [
        "Operational efficiency",
        "Maintenance coordination",
        "Utilities management",
        "Building systems monitoring",
      ],
      why: "Youthforce's facility management ensures your property operates at peak efficiency with professional oversight.",
    },
    {
      title: "Housekeeping",
      overview:
        "Professional housekeeping and cleaning services maintaining highest standards of hygiene and presentation.",
      scope: "Cleaning, housekeeping and maintenance services for commercial and residential properties.",
      industries: "Hotels, Offices, Hospitals, Residential Complexes, Shopping Malls",
      benefits: [
        "Professional cleaning standards",
        "Customized service schedules",
        "Quality assurance protocols",
        "Eco-friendly practices",
      ],
      why: "Youthforce's housekeeping teams deliver immaculate facilities reflecting your organization's quality standards.",
    },
    {
      title: "Fire & Safety",
      overview:
        "Specialized fire safety management, equipment handling and emergency response protocols for all facility types.",
      scope: "Fire safety management, emergency response, equipment maintenance and compliance support.",
      industries: "Manufacturing Plants, Warehouses, Commercial Buildings, Industrial Facilities",
      benefits: [
        "Emergency response readiness",
        "Fire safety compliance",
        "Equipment maintenance",
        "Staff safety training",
      ],
      why: "Youthforce's fire safety expertise protects your facility and personnel with comprehensive emergency protocols.",
    },
    {
      title: "Electronic Surveillance",
      overview:
        "CCTV systems, monitoring services and digital security solutions providing 24/7 surveillance coverage.",
      scope: "CCTV installation, monitoring, digital surveillance and electronic security system management.",
      industries: "All Commercial and Industrial Sectors",
      benefits: [
        "24/7 surveillance coverage",
        "Remote monitoring capability",
        "Incident recording and evidence",
        "Security system integration",
      ],
      why: "Youthforce's surveillance solutions provide the technical backbone for modern, comprehensive security operations.",
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Assessment",
      description: "In-depth site analysis and security needs evaluation",
    },
    {
      number: "02",
      title: "Deployment",
      description: "Customized personnel and resource allocation",
    },
    {
      number: "03",
      title: "Training",
      description: "Role-specific preparation and protocol briefing",
    },
    {
      number: "04",
      title: "Operations",
      description: "24/7 monitoring and incident response execution",
    },
    {
      number: "05",
      title: "Reporting",
      description: "Structured feedback and performance analytics",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="comprehensive-services">
      {/* HERO SECTION */}
      <section className="comp-services-hero">
        <div className="comp-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Our Comprehensive Security Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            From factory floors to five-star events, we provide security personnel for every environment — trained, background-verified, and accountable to your site's unique requirements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <a href="#services-detail" className="primary-btn">
              Explore All Services
            </a>
          </motion.div>
        </div>

        <div className="comp-hero-visual">
          <motion.div
            className="hero-icon-large"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            <FaShieldAlt />
          </motion.div>
        </div>
      </section>

      {/* SERVICE CATEGORIES GRID */}
      <section className="comp-service-categories">
        <div className="section-heading">
          <span>Service Portfolio</span>
          <h2>Premium Security Solutions for Every Industry</h2>
          <p>
            Specialized security deployment across 12 distinct service categories
          </p>
        </div>

        <motion.div
          className="comp-categories-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {serviceCategories.map((service, index) => (
            <motion.div
              key={index}
              className="comp-category-card"
              variants={itemVariants}
            >
              <div className="comp-category-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.tagline}</p>
              <div className="comp-card-arrow">→</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* DETAILED SERVICE BLOCKS */}
      <section className="comp-detailed-services" id="services-detail">
        <div className="section-heading">
          <span>Service Details</span>
          <h2>Deep Dive into Each Security Solution</h2>
          <p>
            Comprehensive information about each service offering and its benefits
          </p>
        </div>

        <div className="comp-services-blocks">
          {detailedServices.map((service, index) => (
            <motion.div
              key={index}
              className="comp-service-block"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="comp-block-header">
                <div className="comp-block-number">{index + 1}</div>
                <h3>{service.title}</h3>
              </div>

              <div className="comp-block-content">
                <div className="comp-block-section">
                  <h4>Overview</h4>
                  <p>{service.overview}</p>
                </div>

                <div className="comp-block-section">
                  <h4>Scope</h4>
                  <p>{service.scope}</p>
                </div>

                <div className="comp-block-section">
                  <h4>Industries Served</h4>
                  <p>{service.industries}</p>
                </div>

                <div className="comp-block-section">
                  <h4>Key Benefits</h4>
                  <ul className="comp-benefits-list">
                    {service.benefits.map((benefit, i) => (
                      <li key={i}>
                        <FaCheck className="benefit-check" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="comp-block-section comp-why-section">
                  <h4>Why Youthforce</h4>
                  <p>{service.why}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROCESS DIAGRAM */}
      <section className="comp-process-section">
        <div className="section-heading">
          <span>Our Methodology</span>
          <h2>The Youthforce Security Process</h2>
          <p>
            Structured deployment from comprehensive assessment to continuous operational excellence
          </p>
        </div>

        <div className="comp-process-diagram">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              className="comp-process-step"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="comp-step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>

              {index < processSteps.length - 1 && (
                <div className="comp-step-connector">
                  <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                    <path
                      d="M 0 20 Q 50 0, 100 20"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray="5,5"
                    />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="comp-cta-section">
        <motion.div
          className="comp-cta-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Secure Your Operations?</h2>
          <p>
            Let our security experts assess your unique needs and design a comprehensive protection strategy.
          </p>

          <div className="comp-cta-buttons">
            <a href="#quote" className="primary-btn">
              Request Security Assessment
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Our Team
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default ComprehensiveServices;
