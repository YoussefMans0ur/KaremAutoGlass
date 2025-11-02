import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import "./WorkSliderSection.css"; // لو حبيت تفصل الستايلات

export default function WorkSliderSection() {
  const sliderImages = [
    "/assets/work/img1.jpg",
    "/assets/work/img2.jpg",
    "/assets/work/img3.jpg",
    "/assets/work/img4.jpg",
    "/assets/work/img5.jpg",
    "/assets/work/img6.jpg",
    "/assets/work/img7.jpg",
    "/assets/work/img8.jpg",
    "/assets/work/img9.jpg",
    "/assets/work/img10.jpg",
  ];

  return (
    <section
      className="py-5 text-center text-white"
      style={{
        background: "linear-gradient(135deg, #111 50%, #b30000 100%)",
        direction: "rtl",
      }}
    >
      <div className="container">
        <h2
          className="fw-bold mb-4"
          style={{
            color: "#ff4d4d",
            textShadow: "0 0 8px rgba(255,0,0,0.6)",
          }}
        >
          لقطات من شغلنــا
        </h2>

        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper rounded-4 shadow-lg custom-swiper"
          style={{ maxWidth: "900px" }}
        >
          {sliderImages.map((src, i) => (
            <SwiperSlide key={i}>
              <img
                src={src}
                alt={`صورة ${i + 1}`}
                style={{
                  width: "100%",
                  height: "450px",
                  objectFit: "cover",
                  borderRadius: "18px",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
