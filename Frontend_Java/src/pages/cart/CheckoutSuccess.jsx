import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaShoppingCart, FaHome } from "react-icons/fa";

export default function CheckoutSuccess() {
  const navigate = useNavigate();

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div
        className="border rounded-4 shadow-sm bg-white p-4"
        style={{ maxWidth: 600, width: "100%" }}
      >
        <div className="text-center mb-4">
          <FaCheckCircle size={80} color="#28a745" className="mb-3" />
          <h2 className="fw-bold text-success mb-2">Đặt hàng thành công!</h2>
          <p className="text-muted mb-0">
            Cảm ơn bạn đã mua hàng tại <strong>GreenFuel</strong>.
          </p>
          <p className="text-muted">Đơn hàng của bạn đang được xử lý và sẽ sớm giao đến bạn.</p>
        </div>

        <div className="border rounded-3 p-3 mb-4" style={{ backgroundColor: "#f9f9f9" }}>
          <h5 className="fw-semibold mb-2">Thông tin đơn hàng</h5>
          <div className="d-flex justify-content-between mb-1">
            <span>Mã đơn hàng:</span>
            <span>#123456</span>
          </div>
          <div className="d-flex justify-content-between mb-1">
            <span>Ngày đặt:</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span>Tổng tiền:</span>
            <span className="fw-bold text-danger">1.250.000₫</span>
          </div>
        </div>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <button
            className="btn fw-semibold px-4 py-2 d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: "#FFD700",
              border: "none",
              borderRadius: "8px",
              color: "#000",
              minWidth: 180,
              transition: "all 0.3s ease",
              gap: "8px",
            }}
            onClick={() => navigate("/products")}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FFC300")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FFD700")}
          >
            <FaShoppingCart /> Tiếp tục mua sắm
          </button>

          <button
            className="btn btn-outline-secondary fw-semibold d-flex align-items-center justify-content-center"
            style={{
              borderRadius: "8px",
              minWidth: 180,
              transition: "all 0.3s ease",
              gap: "8px",
            }}
            onClick={() => navigate("/")}
          >
            <FaHome /> Quay về trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
