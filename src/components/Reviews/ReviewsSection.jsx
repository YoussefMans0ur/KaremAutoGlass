import React, { useEffect } from "react";
import ReviewCard from "./ReviewCard";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ReviewsSection() {
  const reviews = [
  {
    stars: 5,
    quote: "شغل محترم وسعره ممتاز. ركبت زجاج كورولا 2020 وطلع أفضل من التوكيل.",
    author: "عميل من المطريّة",
  },
  {
    stars: 5,
    quote: "سعر شعبي وجودة عالية.",
    author: "عميل من الزيتون",
  },
  {
    stars: 5,
    quote: "التركيب كان سريع جدًا والخامات أصلية. أنصح أي حد محتاج زجاج.",
    author: "عميل من مدينة نصر",
  },
  {
    stars: 5,
    quote: "فريق محترف وودود. تجربة ممتازة وبسعر عادل.",
    author: "عميل من المعادي",
  },
];


  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section
      className="py-5 text-center"
      // style={{
      //   backgroundColor: "#111",
      //   direction: "rtl",
      // }}
    >
      <div className="container">
        <h2 className="fw-bold mb-4" style={{ color: "#b30000" }}>
          آراء العملاء
        </h2>
        <div className="row g-4 justify-content-center">
          {reviews.map((review, index) => (
            <div
              className="col-md-5"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <ReviewCard {...review} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
