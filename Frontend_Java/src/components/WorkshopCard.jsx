import React from "react";

const WorkshopCard = ({ workshop }) => {
  const imageUrl = workshop.image
    ? `http://localhost:8080/api/public/workshops/image/${workshop.image}`
    : "https://bizweb.dktcdn.net/100/502/883/themes/934584/assets/no-image.png";

  return (
    <div className="col-6 col-md-3 mb-4">
      <div
        className="card h-100 border-0 shadow-sm position-relative overflow-hidden workshop-card"
        style={{
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          borderRadius: "10px",
        }}
      >
        <div className="overflow-hidden">
          <img
            src={imageUrl}
            className="card-img-top workshop-img"
            alt={workshop.workshopName}
            style={{
              height: "220px",
              width: "100%",
              objectFit: "cover",
              borderTopLeftRadius: "10px",
              borderTopRightRadius: "10px",
              transition: "transform 0.4s ease",
            }}
            onError={(e) => {
              e.currentTarget.src =
                "https://bizweb.dktcdn.net/100/502/883/themes/934584/assets/no-image.png";
            }}
          />
        </div>

        <div className="card-body text-center">
          <h6 className="fw-semibold text-truncate">{workshop.workshopName}</h6>
          <p className="text-danger fw-bold mb-1">
            {workshop.specialPrice
              ? workshop.specialPrice.toLocaleString("vi-VN") + "₫"
              : "InComing"}
          </p>
          {workshop.discount > 0 && (
            <small className="text-muted text-decoration-line-through">
              {workshop.price?.toLocaleString("vi-VN")}.000₫
            </small>
          )}
          <p className="text-muted small mb-0">
            {workshop.startTime ? new Date(workshop.startTime).toLocaleDateString("vi-VN") + " " + new Date(workshop.startTime).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
            {workshop.startTime && workshop.endTime ? " - " : ""}
            {workshop.endTime ? new Date(workshop.endTime).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}
          </p>
          {workshop.address && <p className="text-muted small mb-0">{workshop.address}</p>}
          {workshop.quantity !== undefined && workshop.maxParticipants !== undefined && (
            <p className="text-muted small mb-0">{workshop.quantity}/{workshop.maxParticipants} chỗ trống</p>
          )}
          <button className="btn btn-primary btn-sm mt-3 add-cart-btn">
            Thêm vào giỏ
          </button>
        </div>

        <style>
          {`
            .workshop-card:hover {
              transform: translateY(-6px);
              box-shadow: 0 6px 20px rgba(0,0,0,0.15);
            }
            .workshop-card:hover .workshop-img {
              transform: scale(1.08);
            }
            .add-cart-btn {
              opacity: 0;
              transform: translateY(10px);
              transition: all 0.3s ease;
            }
            .workshop-card:hover .add-cart-btn {
              opacity: 1;
              transform: translateY(0);
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default WorkshopCard;
