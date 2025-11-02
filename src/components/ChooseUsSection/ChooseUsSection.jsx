import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { CheckCircleFill } from "react-bootstrap-icons";

export default function ChooseUsSection() {
  const points = [
    "سعر منافس بفضل موقعنا في قلب سوق الزجاج وقطع الغيار.",
    "جودة شغل Premium زي التوكيل، لكن في وقت أسرع.",
    "خدمة سريعة واحترافية من فريق خبرة في تركيب الزجاج.",
    "خامات أصلية ومضمونة 100٪.",
    "ضمان كامل على التركيب وجودة التنفيذ.",
    "رضا العملاء هو أولويتنا — هدفنا إنك تخرج مبسوط من التجربة 💯.",
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section
      className="py-5"
      style={{
        backgroundColor: "#f8f9fa",
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3" style={{ color: "#b30000" }}>
            ليه تختارنا؟
          </h2>
          <p className="text-secondary fs-5">
            لمعادلة اللي محدش بيقدر يوفرها — جودة التوكيل بسعر منطقتنا 💪
          </p>
        </div>

        <div className="row g-4">
          {points.map((point, index) => (
            <div className="col-md-6" key={index} data-aos="fade-up">
              <div
                className="p-4 rounded-4 shadow-sm d-flex align-items-start bg-white h-100"
                style={{ transition: "transform 0.3s", borderRight: "5px solid #b30000" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <CheckCircleFill
                  className="ms-2 flex-shrink-0"
                  color="#b30000"
                  size={28}
                />
                <p className="mb-0 fw-semibold">{point}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
