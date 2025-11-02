import React from "react";
import about from "../../assets/about.jpg";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AboutUsSection() {
  return (
    <section className="py-5 position-relative d-flex align-items-center text-white" 
      style={{
          backgroundImage: `url(${about})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "70vh",
          direction: "rtl",
          textAlign: "right",
        }}
    >
      {/* طبقة غامقة خفيفة فوق الصورة */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: "rgba(0,0,0,0.7)",
          zIndex: 1,
        }}
      ></div>
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="fw-bold mb-3" style={{ color: "#b30000" }}>مين إحنا؟</h2>
            <div style={{ width: "50px", height: "4px", backgroundColor: "#b30000", marginBottom: "20px" }}></div>
            <p className="fs-5">
              <strong>Karem Auto Glass</strong> خبرة سنين في مجال زجاج السيارات.
            </p>
            <p className="fs-5">
              هدفنا نوصل للعميل <strong>أفضل جودة تركيب</strong> بأفضل سعر ممكن — من غير لف ولا دوران.
            </p>
          </div>
          {/* <div className="col-md-6 text-center">
            <img
              src={about} // ممكن تحط صورة حقيقية للورشة
              alt="About Karem Auto Glass"
              className="img-fluid rounded-4 shadow"
            />
          </div> */}
        </div>
      </div>
    </section>
  );
}
