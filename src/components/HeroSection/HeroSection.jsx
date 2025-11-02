import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import hero from "../../assets/hero.jpg";
import hero2 from "../../assets/hero2.jpg";
import c1 from "../../assets/c1.jpg";
import c2 from "../../assets/c2.jpg";

export default function HeroSection() {
  return (
    <section
      className="position-relative d-flex align-items-center text-white"
      style={{
        backgroundImage: `url(${hero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "95vh",
        direction: "rtl",
        textAlign: "right",
      }}
    >
      {/* طبقة غامقة خفيفة فوق الصورة */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: "rgba(0,0,0,0.68)",
          zIndex: 1,
        }}
      ></div>

      {/* المحتوى */}
      <div className="container-fluid position-relative" style={{ zIndex: 2 }}>
        <div className="row">
          <div className="col-md-7 me-3">
            <h1
              className="fw-bold mb-1"
              style={{ fontSize: "4rem", color: "#b30000" }}
            >
              Karem Auto Glass
            </h1>
            <h3
              className="fw-bold mb-5"
              style={{ fontSize: "3rem", color: "#b30000" }}
            >
              كارم زجاج سيارات
            </h3>
            <h4 className="fw-semibold mb-4 text-white">
              سعر منطقتنا… بجودة التوكيلات
            </h4>
            <p className="mb-5 text-white"
              style={{ fontSize: "1.5rem" }}>
              المكان الصح لو بتدور على جودة من غير مبالغة في السعر.  
              في قلب القاهرة – شارع الكابلات، جنب أكبر سوق لقطع الغيار،  
              هتلاقي تركيب زجاج احترافي وخامات أصلية  
              بنفس معايير الجودة الأصلية … وبسعر عادل يناسب كل الناس.
            </p>

            <div className="d-flex gap-3 flex-wrap">
              <a
                  href="https://wa.me/201147302062"
                  target="_blank"
                  rel="noopener noreferrer"
              >

                <button className="btn btn-reserve fw-bold px-4 py-2">
                    احجز تركيبك الآن
                </button>
              </a>

              <a
                href="tel:01090183202"
                target="_blank"
              >       
                <button className="btn btn-contact fw-bold px-4 py-2">
                  اتصل بينا فورًا
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
