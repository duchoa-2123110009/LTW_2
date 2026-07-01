import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaUserAlt, FaPhoneAlt, FaBoxOpen } from "react-icons/fa";

export default function Checkout() {
  const navigate = useNavigate();
  const email = localStorage.getItem("email");
  const bookingCartId = localStorage.getItem("bookingCartId");
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const [userRes, cartRes] = await Promise.all([
          axiosClient.get(`/api/public/users/email/${email}`),
          axiosClient.get(`/api/public/users/${email}/booking-carts/${bookingCartId}`),
        ]);
        setUser(userRes.data);
        setCart(cartRes.data);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [email, bookingCartId, token]);

  const handleCheckout = async () => {
    try {
      if (!email || !bookingCartId || !token) {
        alert("⚠️ Thiếu thông tin người dùng hoặc chưa đăng nhập!");
        return;
      }
      if (!cart || !cart.workshops || cart.workshops.length === 0) {
        alert("🛒 Giỏ hàng của bạn đang trống!");
        return;
      }

      axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const url = `/api/public/users/${email}/booking-carts/${bookingCartId}/payments/CASH_ON_DELIVERY/order`;
      console.log("📡 Gửi yêu cầu:", url);

      const res = await axiosClient.post(url);

      if (res.status === 200 || res.status === 201) {
        console.log("✅ Đơn hàng thành công:", res.data);
        navigate("/checkout-success");
      } else {
        console.error("❌ Thanh toán thất bại:", res);
        alert("Thanh toán thất bại, thử lại sau!");
      }
    } catch (err) {
      console.error("❌ Lỗi thanh toán:", err.response || err);
      if (err.response && err.response.status === 400) {
        alert("Lỗi 400: Kiểm tra lại bookingCartId hoặc userEmail — có thể giỏ hàng trống!");
      } else {
        alert("Không thể xử lý đơn hàng. Kiểm tra lại kết nối hoặc thông tin giỏ hàng!");
      }
    }
  };

  if (loading)
    return <p className="text-center mt-5 fs-5 text-muted">Đang tải thông tin thanh toán...</p>;

  if (!user || !cart)
    return <p className="text-center mt-5 text-danger">Không thể tải thông tin thanh toán.</p>;

  return (
    <div className="container mt-5 mb-5">
      <h3 className="fw-bold text-uppercase text-center mb-4 text-primary">
        <FaBoxOpen className="me-2" /> Xác nhận đơn hàng
      </h3>

      <div className="row g-4">
        <div className="col-lg-5 col-md-12">
          <div className="border rounded-4 shadow-sm bg-white p-4 h-100">
            <h5 className="fw-bold text-dark mb-3">
              <FaUserAlt className="me-2 text-primary" />
              Thông tin người nhận
            </h5>
            <div className="ps-1">
              <p className="mb-2">
                <strong>Họ tên:</strong> {user.firstName} 
              </p>
              <p className="mb-2">
                <strong>Email:</strong> {user.email}
              </p>
              <p className="mb-2">
                <FaPhoneAlt className="me-2 text-secondary" />
                {user.mobileNumber}
              </p>
              {user.address ? (
                <>
                  <p className="mb-1">
                    <FaMapMarkerAlt className="me-2 text-danger" />
                    <strong>Địa chỉ:</strong> {user.address.buildingName},{" "}
                    {user.address.street}, {user.address.city}
                  </p>
                  <p className="text-muted small">
                    {user.address.state}, {user.address.country} - {user.address.pincode}
                  </p>
                </>
              ) : (
                <p className="fst-italic text-muted">Chưa cập nhật địa chỉ</p>
              )}
            </div>

            <hr />
            <div>
              <h6 className="fw-semibold">Phương thức thanh toán</h6>
              <div className="alert alert-light border mt-2 mb-0 py-2">
                <i className="fa-solid fa-money-bill-wave text-success me-2"></i>
                Thanh toán khi nhận hàng (COD)
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-7 col-md-12">
          <div className="border rounded-4 shadow-sm bg-white p-4">
            <h5 className="fw-bold text-dark mb-3">
              <FaBoxOpen className="me-2 text-primary" /> Tóm tắt đơn hàng
            </h5>

            <div
              style={{
                maxHeight: "400px",
                overflowY: "auto",
                scrollbarWidth: "thin",
                scrollbarColor: "#ccc #f5f5f5",
              }}
            >
              {cart.workshops.map((w) => (
                <div
                  key={w.workshopId}
                  className="d-flex align-items-center justify-content-between border-bottom py-2"
                >
                  <div className="d-flex align-items-center" style={{ gap: "10px" }}>
                    <img
                      src={`http://localhost:8080/api/public/workshops/image/${w.image}`}
                      alt={w.workshopName}
                      style={{
                        width: 60,
                        height: 60,
                        borderRadius: 8,
                        objectFit: "cover",
                        border: "1px solid #eee",
                      }}
                    />
                    <div>
                      <p className="fw-semibold mb-1 text-truncate" style={{ maxWidth: 200 }}>
                        {w.workshopName}
                      </p>
                      <small className="text-muted">x{w.quantity}</small>
                    </div>
                  </div>
                  <span className="fw-bold text-danger">
                    {(w.specialPrice * w.quantity).toLocaleString("vi-VN")}₫
                  </span>
                </div>
              ))}
            </div>

            <hr />
            <div className="d-flex justify-content-between fs-5 fw-bold">
              <span>Tổng cộng:</span>
              <span className="text-danger">
                {cart.totalPrice?.toLocaleString("vi-VN")}₫
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="btn w-100 mt-4 fw-semibold py-2"
              style={{
                background: "#FFD700",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
              }}
            >
              Xác nhận đặt hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
