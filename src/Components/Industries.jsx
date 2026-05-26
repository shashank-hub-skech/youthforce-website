import { motion } from "framer-motion";
import {
  FaIndustry,
  FaBuilding,
  FaSchool,
  FaHotel,
  FaHospital,
  FaWarehouse,
  FaUsers,
  FaStore,
} from "react-icons/fa";

function Industries() {
  const industries = [
    {
      icon: <FaIndustry />,
      title: "Manufacturing & Industrial",
      desc: "Factories, plants, production units and industrial complexes.",
    },
    {
      icon: <FaBuilding />,
      title: "Corporate Offices",
      desc: "IT parks, office campuses, commercial buildings and business spaces.",
    },
    {
      icon: <FaSchool />,
      title: "Educational Institutions",
      desc: "Schools, colleges, hostels, universities and campuses.",
    },
    {
      icon: <FaHotel />,
      title: "Hotels & Hospitality",
      desc: "Hotels, resorts, guest properties and hospitality environments.",
    },
    {
      icon: <FaHospital />,
      title: "Healthcare Facilities",
      desc: "Hospitals, clinics and patient-sensitive premises.",
    },
    {
      icon: <FaWarehouse />,
      title: "Warehousing & Logistics",
      desc: "Storage hubs, logistics parks and supply chain environments.",
    },
    {
      icon: <FaUsers />,
      title: "Events & Gatherings",
      desc: "Crowd management, conferences, VIP movements and event security.",
    },
    {
      icon: <FaStore />,
      title: "Retail & Commercial",
      desc: "Retail outlets, showrooms, malls and high-footfall spaces.",
    },
  ];

  return (
    <section className="industries-section" id="industries">
      <div className="section-heading">
        <span>Industries We Serve</span>
        <h2>Security Expertise Across Business Environments</h2>
        <p>
          Industry-specific security deployment built around operational realities.
        </p>
      </div>

      <div className="industries-grid">
        {industries.map((industry, index) => (
          <motion.div
            className="industry-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="industry-icon">{industry.icon}</div>
            <h3>{industry.title}</h3>
            <p>{industry.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Industries;