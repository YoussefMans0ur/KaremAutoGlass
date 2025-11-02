import React from "react";
import { motion } from "framer-motion";

export default function GallerySection() {
  const images = [
    "/assets/cars/i1.jpg",
    "/assets/cars/i4.jpg",
    "/assets/cars/a4.jpg",
    "/assets/cars/i5.jpg",
    "/assets/cars/i2.jpg",
    "/assets/cars/i7.jpg",
    "/assets/cars/i8.jpg",
    "/assets/cars/i9.jpg",
    "/assets/cars/i3.jpg",
  ];

  return (
    <section
      className="py-5 text-center"
      style={{ backgroundColor: "#f8f9fa", direction: "rtl" }}
    >
      <div className="container">
        <motion.h2
          className="fw-bold mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ color: "#b30000" }}
        >
          من داخل كــارم أوتو جلاس
        </motion.h2>

        <motion.p
          className="text-muted mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          لمحة من داخل محلنا – شغلنا، فريقنا، وخبرتنا على أرض الواقع
        </motion.p>

        <div className="row g-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              className="col-12 col-md-6 col-lg-4"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div
                style={{
                  overflow: "hidden",
                  borderRadius: "18px",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                }}
              >
                <motion.img
                  src={src}
                  alt={`صورة ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "350px",
                    objectFit: "cover",
                    transition: "all 0.4s ease",
                  }}
                  whileHover={{ scale: 1.08 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
