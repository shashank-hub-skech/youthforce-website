import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaClock, FaGraduationCap, FaCheckCircle } from "react-icons/fa";

function Career() {
  const openPositions = [
    {
      id: 1,
      title: "Security Guard",
      location: "Nagpur, Maharashtra",
      experience: "1-3 years",
      shift: "Day / Night / Rotational",
      desc: "Skilled security personnel for various client deployments with proven experience in site management.",
      benefits: [
        "Competitive Salary Package",
        "Performance Incentives",
        "PF & ESIC Benefits",
        "In-house Training Program",
        "Career Growth Opportunities",
      ],
    },
    {
      id: 2,
      title: "Senior Security Officer",
      location: "Nagpur, Maharashtra",
      experience: "3-5 years",
      shift: "Day / Rotational",
      desc: "Lead security operations, manage teams, and ensure SOP compliance across assigned sites.",
      benefits: [
        "Premium Salary Package",
        "Leadership Development",
        "Site Management Training",
        "PF & ESIC Benefits",
        "Travel Allowance",
      ],
    },
    {
      id: 3,
      title: "VIP Protection Specialist",
      location: "Nagpur, Maharashtra",
      experience: "2-4 years",
      shift: "As Required",
      desc: "Professional VIP protection and executive movement security with specialized training.",
      benefits: [
        "High Remuneration",
        "Specialized Training",
        "Flexible Schedule",
        "Performance Bonuses",
        "Medical Coverage",
      ],
    },
    {
      id: 4,
      title: "Training Instructor",
      location: "Nagpur, Maharashtra",
      experience: "5+ years",
      shift: "Day Shift",
      desc: "Train and develop security personnel at Youth Force Security Academy with industry best practices.",
      benefits: [
        "Attractive Salary",
        "Training Materials Provided",
        "Curriculum Development Role",
        "Professional Development",
        "Gratuity Benefits",
      ],
    },
  ];

  const handleApply = (position) => {
    alert(`Thank you for your interest in ${position.title}. Please send your resume to careers@youthforceindia.com with the subject line: "${position.title} Application"`);
  };

  return (
    <section className="career-section" id="career">
      <div className="section-heading">
        <span>Join Our Team</span>
        <h2>Career Opportunities at Youthforce</h2>
        <p>
          Be part of a growing security organization with 20 years of excellence
          and commitment to professional development
        </p>
      </div>

      <div className="career-intro">
        <p>
          Youthforce Security Services is looking for dedicated and professional
          individuals who are passionate about security, integrity, and team
          excellence. We offer competitive packages, comprehensive training, and
          career advancement opportunities.
        </p>
      </div>

      <div className="positions-grid">
        {openPositions.map((position, index) => (
          <motion.div
            className="position-card"
            key={position.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>{position.title}</h3>

            <div className="position-meta">
              <div className="meta-item">
                <FaMapMarkerAlt />
                <span>{position.location}</span>
              </div>
              <div className="meta-item">
                <FaGraduationCap />
                <span>{position.experience}</span>
              </div>
              <div className="meta-item">
                <FaClock />
                <span>{position.shift}</span>
              </div>
            </div>

            <p className="position-desc">{position.desc}</p>

            <div className="benefits-section">
              <h4>Benefits</h4>
              <ul className="benefits-list">
                {position.benefits.map((benefit, idx) => (
                  <li key={idx}>
                    <FaCheckCircle /> {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <button
              className="apply-btn"
              onClick={() => handleApply(position)}
            >
              Apply Now
            </button>
          </motion.div>
        ))}
      </div>

      <div className="career-cta">
        <h3>Don't See Your Role?</h3>
        <p>Send your CV and cover letter to:</p>
        <a href="mailto:careers@youthforceindia.com" className="email-link">
          careers@youthforceindia.com
        </a>
        <p>We'd love to hear from you!</p>
      </div>
    </section>
  );
}

export default Career;
