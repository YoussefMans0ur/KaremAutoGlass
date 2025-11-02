// import React from "react";
// // import logo from "../../../public/logoo.png";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark position-relative" style={{backgroundColor: "#fff"}}>
//       <div className="container d-flex justify-content-between align-items-center">
//         {/* اللوجو */}
//         <div className="" style={{width: "150px", height: "150px"}}>
//           <img src="/logoo.png" alt="sss" className="w-100" />

//         </div>
//          {/* <a className="navbar-brand fw-bold" href="#">
//           Karem Auto Glass
//         </a> */}

//         {/* القايمة */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div
//           className="collapse navbar-collapse justify-content-end"
//           id="navbarNav"
//         >
//           <ul className="navbar-nav">
//             <li className="nav-item">
//               <a className="nav-link active" href="#">
//                 الرئيسية
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link " href="#">
//                 ليه تختارنا
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#">
//                 خدماتنا
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#">
//                 أعمالنا
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#">
//                 آراء العملاء
//               </a>
//             </li>
//             <li className="nav-item">
//               <a className="nav-link" href="#">
//                 تواصل معنا
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }



import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top"
      style={{
        background: "linear-gradient(90deg, #000 70%, #b30000 100%)",
        direction: "rtl",
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* اللوجو */}
        <a
          href="#"
          className="navbar-brand d-flex align-items-center"
          style={{ gap: "10px" }}
        >
          <img
            src="/logoo.png"
            alt="Karem Auto Glass Logo"
            style={{
              width: "90px",
              height: "90px",
              objectFit: "contain",
              borderRadius: "50%",
              backgroundColor: "#fff",
              padding: "5px",
            }}
          />
          <span
            className="fw-bold fs-5"
            style={{ color: "#ff4d4d", textShadow: "0 0 6px rgba(255,0,0,0.4)" }}
          >
            Karem Auto Glass
          </span>
        </a>

        {/* زرار الموبايل */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span
            className="navbar-toggler-icon"
            style={{ filter: "invert(1)" }}
          ></span>
        </button>

        {/* القايمة */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center gap-lg-3">
            {[
              "الرئيسية",
              "ليه تختارنا",
              "خدماتنا",
              "أعمالنا",
              "آراء العملاء",
              "تواصل معنا",
            ].map((item, i) => (
              <li className="nav-item" key={i}>
                <a
                  href="#"
                  className="nav-link fw-semibold"
                  style={{
                    color: "white",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#ff4d4d";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "white";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}