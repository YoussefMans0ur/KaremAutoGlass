import React, { useEffect } from "react";
import {
  GeoAltFill,
  TelephoneFill,
  Whatsapp,
  Clock,
  Facebook,
  Instagram,
} from "react-bootstrap-icons";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ContactSection() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const hoverStyle = {
    transition: "all 0.3s ease",
    display: "inline-block",
  };

  return (
    <section
      className="py-5 text-white"
      style={{
        background: "linear-gradient(135deg, #000 60%, #b30000 100%)",
        direction: "rtl",
      }}
    >
      <div className="container" data-aos="fade-up">
        <h2
          className="fw-bold mb-5 text-center"
          style={{
            color: "#ff4d4d",
            textShadow: "0 0 10px rgba(179, 0, 0, 1)",
          }}
        >
          موقعنا وطرق التواصل
        </h2>

        <div className="row align-items-center">
          {/* النصوص */}
          <div
            className="col-lg-6 mb-4 mb-lg-0 text-end fs-5"
            data-aos="fade-left"
          >
            {/* العنوان */}
            <p className="mb-4">
              <a
                href="https://maps.app.goo.gl/SBD4iXefaFuosHoR6"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...hoverStyle,
                  color: "white",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#ff4d4d";
                  e.currentTarget.style.transform = "translateX(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <GeoAltFill className="text-danger ms-2 fs-3" />
                <strong>العنوان:</strong> 25 ش الكابلات، الأميرية، أمام جامع
                خامس الخلفاء الراشدين، القاهرة
              </a>
            </p>

            {/* التليفون */}
            <p className="mb-4">
              <a
                href="tel:01090183202"
                style={{
                  ...hoverStyle,
                  color: "white",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#1a3e97";
                  e.currentTarget.style.transform = "translateX(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <TelephoneFill
                  className="ms-2 fs-3"
                  style={{ color: "#1a3e97" }}
                />
                <strong>رقم التليفون:</strong> 01090183202
              </a>
            </p>

            {/* واتساب */}
            <p className="mb-4">
              <a
                href="https://wa.me/201147302062"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...hoverStyle,
                  color: "white",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#25D366";
                  e.currentTarget.style.transform = "translateX(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <Whatsapp className="text-success ms-2 fs-3" />
                <strong>واتساب:</strong> 01147302062
              </a>
            </p>

            {/* فيسبوك */}
            <p className="mb-4">
              <a
                href="https://www.facebook.com/share/14PPW72zumq/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...hoverStyle,
                  color: "white",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#1877F2";
                  e.currentTarget.style.transform = "translateX(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <Facebook className="ms-2 fs-3" style={{ color: "#1877F2" }} />
                <strong>فيسبوك:</strong> Karem Auto Glass
              </a>
            </p>

            {/* إنستجرام */}
            <p className="mb-4">
              <a
                href="https://www.instagram.com/karemautoglass?igsh=cGp6YjZ0NDdmcWRz"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...hoverStyle,
                  color: "white",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#E1306C";
                  e.currentTarget.style.transform = "translateX(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <Instagram className="ms-2 fs-3" style={{ color: "#E1306C" }} />
                <strong>إنستجرام:</strong> karemautoglass
              </a>
            </p>

            {/* المواعيد */}
            <p className="mb-4">
              <Clock className="text-warning ms-2 fs-3" />
              <strong>مواعيد العمل:</strong> من 10 ص إلى 10 م طوال أيام الأسبوع حتى يوم الأحد
            </p>

            {/* CTA */}
            <a
              href="https://maps.app.goo.gl/SBD4iXefaFuosHoR6"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-danger px-4 py-3 fw-bold rounded-4 shadow mt-3"
              style={{
                transition: "all 0.3s",
                fontSize: "1.2rem",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.07)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              📍 مستنيينك تمرّ علينا النهارده
            </a>
          </div>

          {/* الخريطة */}
          <div className="col-lg-6" data-aos="fade-right">
            <div className="rounded-4 overflow-hidden shadow-lg">
              <iframe
                title="Karem Auto Glass Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3431.014408056951!2d31.2840179!3d30.1134582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145815199805ad99%3A0x273c3c2d334ad888!2z2KfYs9mF2KrYp9mG2LTYr9mK2YTYp9mE2K8g2KfZhNmG2Lkg2KfZhNiqINmI2YTYqNmK2LXYp9mE2KfZhdmK2Ycg2KfZhNmK2LIg2KfZhNmB2YUg2YbYp9iqINi02KfYqdiqINin2YTYp9mE2KfZhdmK2Kkg2KfZhNmK2LHYsdip!5e0!3m2!1sar!2seg!4v1730450000000!5m2!1sar!2seg"
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
