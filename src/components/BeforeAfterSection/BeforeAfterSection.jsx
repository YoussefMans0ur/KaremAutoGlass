import React from "react";
import ReactCompareImage from "react-compare-image";

export default function BeforeAfterSection() {
  const cars = [
    {
      name: "Corolla 2020",
      before: process.env.PUBLIC_URL + "/assets/cars/b1.jpg",
      after: process.env.PUBLIC_URL + "/assets/cars/a1.jpg",
    },
    {
      name: "BMW X6",
      before: process.env.PUBLIC_URL + "/assets/cars/b2.jpg",
      after: process.env.PUBLIC_URL + "/assets/cars/a2.jpg",
    },
    {
      name: "Tiguan",
      before: process.env.PUBLIC_URL + "/assets/cars/b3.jpg",
      after: process.env.PUBLIC_URL + "/assets/cars/a3.jpg",
    },
    {
      name: "Range Rover",
      before: process.env.PUBLIC_URL + "/assets/cars/b4.jpg",
      after: process.env.PUBLIC_URL + "/assets/cars/a4.jpg",
    },
  ];

  return (
    <section className="py-5 bg-light text-center" style={{ direction: "rtl" }}>
      <div className="container">
        <h2 className="fw-bold mb-4 text-dark">🚗 صور قبل وبعد</h2>
        <p className="text-secondary mb-5 fs-5">
          شوف الفرق بنفسك بعد شغل الصيانة واللمسات الاحترافية 💪
        </p>

        <div className="row g-4 justify-content-center">
          {cars.map((car, index) => (
            <div className="col-md-5" key={index}>
              <div className="card border-0 shadow overflow-hidden p-3">
                <div
                  style={{
                    width: "100%",
                    maxWidth: "300px", // 👈 هنا التحكم في الحجم
                    margin: "0 auto",
                  }}
                >
                  <ReactCompareImage
                    leftImage={car.before}
                    rightImage={car.after}
                    aspectRatio="wider"
                  />
                </div>
                <div className="card-body">
                  <h5 className="fw-bold">{car.name}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
