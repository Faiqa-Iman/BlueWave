import React from "react";
import { handleImageError } from "../utils/imageHandler";
import "./Technologies_home.css";

function Technology({ imgSrc, name }) {
  return (
    <div className="col-4 col-md-2 tech-item">
      <div className="tech-card p-3 bg-white rounded shadow-sm text-center">
        <img
          src={imgSrc}
          onError={handleImageError}
          alt={name}
          className="img-fluid mb-2"
          style={{ width: "60px", height: "60px" }}
        />
        <p className="mb-0 fw-semibold">{name}</p>
      </div>
    </div>
  );
}

export default Technology;
