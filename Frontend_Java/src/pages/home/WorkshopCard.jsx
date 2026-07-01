import React from "react";
import { useNavigate } from "react-router-dom";

export default function WorkshopCard({ workshop }) {
  const navigate = useNavigate();

  const imageUrl = workshop.image
    ? `http://localhost:8080/api/public/workshops/image/${workshop.image}`
    : "https://bizweb.dktcdn.net/100/502/883/themes/934584/assets/no-image.png";

  return (
    <div className="col-6 col-md-3 mb-4">
      <div
        className="card h-100 border-0 shadow workshop-card overflow-hidden"
        style={{ cursor: "pointer", borderRadius: "16px" }}
        onClick={() => navigate(`/workshop/${workshop.workshopId}`)}
      >
        <div className="ratio ratio-1x1 overflow-hidden">
          <img
            src={imageUrl}
            alt={workshop.workshopName}
            className="card-img-top img-fluid workshop-img"
            onError={(e) => {
              e.currentTarget.src =
                "https://bizweb.dktcdn.net/100/502/883/themes/934584/assets/no-image.png";
            }}
          />
        </div>

        <div className="card-body text-center p-3">
          <h6
            className="card-title mb-2"
            style={{
              fontWeight: 600,
              fontSize: "0.95rem",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {workshop.workshopName}
          </h6>
          <p
            className="text-danger fw-bold mb-0"
            style={{ fontSize: "1rem" }}
          >
            {workshop.specialPrice
              ? workshop.specialPrice.toLocaleString("vi-VN") + "₫"
              : "InComing"}
          </p>
          <p className="text-muted small mb-0">
            {workshop.startTime ? new Date(workshop.startTime).toLocaleDateString("vi-VN") + " " + new Date(workshop.startTime).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
            {workshop.startTime && workshop.endTime ? " - " : ""}
            {workshop.endTime ? new Date(workshop.endTime).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
          </p>
          {workshop.address && <p className="text-muted small mb-0"><span className="material-symbols-outlined" style={{ fontSize: 14 }}>location_on</span> {workshop.address}</p>}
          {workshop.quantity !== undefined && workshop.maxParticipants !== undefined && (
            <p className="text-muted small mb-0">{workshop.quantity}/{workshop.maxParticipants} chỗ trống</p>
          )}
        </div>
      </div>

      <style>
        {`
          .workshop-card {
            transition: all 0.3s ease;
            border-radius: 16px;
            background-color: #fff;
          }

          .workshop-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.15);
          }

          .workshop-card .workshop-img {
            transition: transform 0.4s ease;
            border-top-left-radius: 16px;
            border-top-right-radius: 16px;
            object-fit: cover;
          }

          .workshop-card:hover .workshop-img {
            transform: scale(1.1);
          }
        `}
      </style>
    </div>
  );
}
