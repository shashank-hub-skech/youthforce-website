import { motion } from "framer-motion";

import gallery1 from "../assets/images/gallery/gallery1.jpg";
import gallery2 from "../assets/images/gallery/gallery2.jpg";
import gallery3 from "../assets/images/gallery/gallery3.jpg";
import gallery4 from "../assets/images/gallery/gallery4.jpg";
import gallery5 from "../assets/images/gallery/gallery5.jpg";
import gallery6 from "../assets/images/gallery/gallery6.jpg";

function Gallery() {
  const images = [
    gallery1,
    gallery2,
    gallery3,
    gallery4,
    gallery5,
    gallery6,
  ];

  return (
    <section className="gallery-section">
      <div className="section-heading">
        <span>Operational Gallery</span>
        <h2>Security Operations in Action</h2>
        <p>
          Real deployments, real teams, real operational environments.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <motion.div
            className="gallery-card"
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <img src={img} alt="Youthforce Operations" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;