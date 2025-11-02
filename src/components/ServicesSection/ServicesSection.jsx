import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Wrench, Droplet, Building2, Car, ShieldCheck, Layers } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Car size={40} color="#b30000" />,
    title: "تغيير الزجاج الأمامي والخلفي",
    desc: "لكل أنواع السيارات بخامات أصلية وبأعلى دقة تركيب.",
  },
  {
    icon: <Wrench size={40} color="#b30000" />,
    title: "معالجة النقرات والشروخ",
    desc: "بأحدث التقنيات اللي بتحافظ على شكل الزجاج ومتانته.",
  },
  {
    icon: <Layers size={40} color="#b30000" />,
    title: "تركيب الزجاج الجانبي",
    desc: "بشكل دقيق ومن غير أي تلف.",
  },
  {
    icon: <ShieldCheck size={40} color="#b30000" />,
    title: "خامات أصلية ومضمونة",
    desc: "زجاج معتمد ومضمون 100٪ لكل الموديلات.",
  },
  {
    icon: <Droplet size={40} color="#b30000" />,
    title: "تركيب نظيف بدون تسريب",
    desc: "تنفيذ احترافي يضمن لك عزل كامل ومظهر أنيق.",
  },
  {
    icon: <Building2 size={40} color="#b30000" />,
    title: "قسم خاص للشركات والتوكيلات",
    desc: "توريد وتركيب الزجاج لمراكز الصيانة والشركات.",
  },
];

export default function ServicesSection() {
  return (
    <section
      className="py-5 text-center text-white"
      style={{
        backgroundColor: "#111",
        direction: "rtl",
      }}
    >
      <div className="container py-4">
        <h2 className="fw-bold mb-4" style={{ color: "#b30000" }}>
          خدماتنا
        </h2>
        <h5 className="text-light mb-5">
          خدمات <span style={{ color: "#b30000" }}>Karem Auto Glass</span>
        </h5>

        <div className="row g-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="col-md-4"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                className="p-4 h-100 shadow rounded-4"
                style={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #b30000",
                }}
              >
                <div className="mb-3">{service.icon}</div>
                <h5 className="fw-bold mb-2 text-white">{service.title}</h5>
                <p className="text-light small">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <button
            className="btn btn-service-section fw-bold px-4 py-2"
          >
            اعرف سعر زجاج عربيتك اليوم
          </button>
        </motion.div>
      </div>
    </section>
  );
}
