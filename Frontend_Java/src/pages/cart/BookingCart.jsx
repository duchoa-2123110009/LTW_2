import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaUserAlt, FaPhoneAlt, FaBoxOpen } from "react-icons/fa";


export default function BookingCart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const email = localStorage.getItem("email");
  const bookingCartId = localStorage.getItem("bookingCartId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        if (!email || !bookingCartId || !token) {
          setLoading(false);
          return;
        }
        axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const res = await axiosClient.get(`/api/public/users/${email}/booking-carts/${bookingCartId}`);
        setCart(res.data);
      } catch (err) {
        console.error("Lỗi tải giỏ hàng:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCart();
  }, [email, bookingCartId, token]);

  const updateQuantity = async (workshopId, quantity) => {
    try {
      if (quantity < 1) {
        await removeItem(workshopId);
        return;
      }
      axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      const res = await axiosClient.put(
        `/api/public/booking-carts/${bookingCartId}/workshops/${workshopId}/quantity/${quantity}`
      );
      setCart(res.data);
    } catch (err) {
      console.error("Lỗi cập nhật số lượng:", err);
    }
  };

  const removeItem = async (workshopId) => {
    try {
      axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      await axiosClient.delete(`/api/public/booking-carts/${bookingCartId}/workshop/${workshopId}`);
      const res = await axiosClient.get(`/api/public/users/${email}/booking-carts/${bookingCartId}`);
      setCart(res.data);
    } catch (err) {
      console.error("Lỗi xóa workshop:", err);
    }
  };

  if (loading) return <p className="text-center mt-5 fs-5">Đang tải giỏ hàng...</p>;
  if (!cart || !cart.workshops || cart.workshops.length === 0)
    return <p className="text-center mt-5 text-muted">Giỏ hàng trống.</p>;

  return (
    <div className="container mt-5 mb-5">
      <h4 className="fw-bold mb-4 text-center text-uppercase">Giỏ hàng của bạn</h4>

      <div className="table-responsive shadow-sm rounded-3 bg-white p-3">
        <table className="table align-middle">
          <thead className="table-light text-center">
            <tr>
              <th>Hình ảnh</th>
              <th>Tên workshop</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody className="text-center">
            {cart.workshops.map((w) => (
              <tr key={w.workshopId}>
                <td style={{ width: "100px" }}>
                  <img
                    src={`http://localhost:8080/api/public/workshops/image/${w.image}`}
                    alt={w.workshopName}
                    className="img-fluid rounded"
                    style={{ height: 80, objectFit: "cover" }}
                  />
                </td>
                <td className="fw-semibold text-start">{w.workshopName}</td>
                <td className="text-danger fw-semibold">
                  {w.specialPrice?.toLocaleString("vi-VN")}₫
                </td>
                <td>
                  <div className="d-flex justify-content-center align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(w.workshopId, w.quantity - 1)}
                    >
                      <i className="fa-solid fa-minus"></i>
                    </button>
                    <span className="fw-semibold">{w.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(w.workshopId, w.quantity + 1)}
                    >
                      <i className="fa-solid fa-plus"></i>
                    </button>
                  </div>
                </td>
                <td className="fw-bold">
                  {(w.specialPrice * w.quantity).toLocaleString("vi-VN")}₫
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeItem(w.workshopId)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="d-flex justify-content-between align-items-center p-3 border-top">
          <h5 className="mb-0">
            Tổng cộng:{" "}
            <span className="text-danger fw-bold">
              {cart.totalPrice?.toLocaleString("vi-VN")}₫
            </span>
          </h5>

          <button
            className="btn btn-primary px-4 py-2 fw-semibold"
            style={{ backgroundColor: "#FFD700", border: "none" }}
            onClick={() => navigate("/checkout")}
          >
            <i className="fa-solid fa-credit-card me-2"></i> Thanh toán
          </button>
        </div>
      </div>
    </div>
  );
}
