import React from "react";

export default function Recommended() {
  const rec = [
    { id: 1, name: "Củ sạc PD 20W", price: 199000, image: "/assets/images/items/1.jpg" },
    { id: 2, name: "Ốp lưng iPhone", price: 99000, image: "/assets/images/items/2.jpg" },
    { id: 3, name: "Dán cường lực", price: 19000, image: "/assets/images/items/3.jpg" },
  ];

  return (
    <div className="mb-4">
      <h5 className="fw-bold">Gợi ý cho bạn</h5>
      <div className="row">
        {rec.map((r) => (
          <div className="col-6 col-md-4 col-lg-3 mb-3" key={r.id}>
            <div className="card h-100">
              <img src={r.image} alt={r.name} className="card-img-top" style={{ height: 140, objectFit: "cover" }} />
              <div className="card-body">
                <div className="small">{r.name}</div>
                <div className="text-danger fw-bold">{r.price.toLocaleString()} ₫</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
