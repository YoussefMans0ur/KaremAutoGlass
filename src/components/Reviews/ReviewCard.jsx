import React from "react";
import { StarFill } from "react-bootstrap-icons"; // لو عايز أيقونات النجوم من Bootstrap Icons
import "bootstrap/dist/css/bootstrap.min.css";

export default function ReviewCard({ stars = 5, quote, author }) {
  return (
    <div
      className="card p-4 shadow-sm rounded-4 h-100"
      style={{
        transition: "transform 0.3s",
        borderRight: "5px solid #b30000",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <div className="mb-2 text-warning fs-5">
        {Array.from({ length: stars }, (_, i) => (
          <StarFill key={i} />
        ))}
      </div>
      <p className="fst-italic mb-2">“{quote}”</p>
      <p className="fw-bold mb-0">— {author}</p>
    </div>
  );
}
