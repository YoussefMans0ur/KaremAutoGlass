import React from "react";
import { Facebook, Instagram, Whatsapp } from "react-bootstrap-icons";

export default function Footer() {
  const iconStyle = {
    transition: "all 0.3s ease",
    transform: "scale(1)",
  };

  const handleHover = (e) => {
    e.currentTarget.style.transform = "scale(1.3) rotate(8deg)";
    e.currentTarget.style.filter = "brightness(1.2)";
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = "scale(1) rotate(0)";
    e.currentTarget.style.filter = "brightness(1)";
  };

  return (
    <footer
      className="text-center text-white py-4"
      style={{
        backgroundColor: "#111",
        direction: "rtl",
      }}
    >
      <div className="container">
        <h5 className="fw-bold mb-3" style={{ color: "#b30000" }}>
          كــارم لزجــاج السيــارات
        </h5>

        <div className="d-flex justify-content-center gap-4 mb-3">
          {/* واتساب */}
          <a
            href="https://wa.me/201147302062"
            target="_blank"
            rel="noopener noreferrer"
            className="fs-3"
            style={{ ...iconStyle, color: "#25D366" }}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <Whatsapp />
          </a>

          {/* فيسبوك */}
          <a
            href="https://www.facebook.com/share/14PPW72zumq/"
            target="_blank"
            rel="noopener noreferrer"
            className="fs-3"
            style={{ ...iconStyle, color: "#1877F2" }}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <Facebook />
          </a>

          {/* إنستجرام */}
          <a
            href="https://www.instagram.com/karemautoglass?igsh=cGp6YjZ0NDdmcWRz"
            target="_blank"
            rel="noopener noreferrer"
            className="fs-3"
            style={{ ...iconStyle, color: "#E1306C" }}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            <Instagram />
          </a>
        </div>

        <p className="small mb-0 text-secondary">
          © {new Date().getFullYear()} جميع الحقوق محفوظة - Karem Auto Glass
        </p>
      </div>
    </footer>
  );
}
