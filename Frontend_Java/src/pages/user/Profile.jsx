import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const res = await axiosClient.get(`/api/public/users/email/${email}`);
        setUser(res.data);
      } catch (err) {
        console.error("Lỗi tải profile:", err);
        toast.error("Không thể tải thông tin người dùng!");
      }
    };
    fetchUser();
  }, [email, token]);

  const handleEditToggle = () => setEditMode(!editMode);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const field = name.split(".")[1];
      setUser({
        ...user,
        address: { ...user.address, [field]: value },
      });
    } else {
      setUser({ ...user, [name]: value });
    }
  };

  const handleSave = async () => {
    try {
      await axiosClient.put(`/api/public/users/${user.userId}`, user);
      toast.success("✅ Cập nhật thông tin thành công!");
      setEditMode(false);
    } catch (err) {
      console.error("Lỗi cập nhật:", err);
      toast.error("❌ Không thể cập nhật thông tin!");
    }
  };

  if (!user) return <p className="text-center mt-5">Đang tải thông tin...</p>;
  const address = user.address || {};

  // Các trường user và address
  const userFields = [
    { label: "Họ & Tên", name: "firstName", type: "text" },
    { label: "Email", name: "email", type: "text", readOnly: true },
    { label: "Số điện thoại", name: "mobileNumber", type: "text" },
  ];

  const addressFields = [
    { label: "Tòa nhà / Building", field: "buildingName" },
    { label: "Đường / Street", field: "street" },
    { label: "Thành phố / City", field: "city" },
    { label: "Bang / State", field: "state" },
    { label: "Quốc gia / Country", field: "country" },
    { label: "Mã bưu điện / Pincode", field: "pincode" },
  ];

  return (
    <div className="container mt-5 mb-5">
      <div
        className="card shadow-lg border-0"
        style={{
          maxWidth: 650,
          margin: "0 auto",
          borderRadius: "12px",
          background: "#fff",
        }}
      >
        <div
          className="card-header bg-primary text-white text-center py-3"
          style={{ borderRadius: "12px 12px 0 0" }}
        >
          <h4 className="fw-bold mb-0">Thông tin cá nhân</h4>
        </div>

        <div className="card-body p-4">
          <h5 className="text-secondary fw-bold mb-3">Thông tin người dùng</h5>

          {/* User fields */}
          {userFields.map(({ label, name, type, readOnly }) => (
            <div className="mb-3 d-flex align-items-center" key={name}>
              <label
                className="form-label fw-semibold me-2 mb-0"
                style={{ minWidth: 140 }}
              >
                {label}:
              </label>
              {editMode && !readOnly ? (
                <input
                  type={type}
                  name={name}
                  value={user[name] || ""}
                  onChange={handleChange}
                  className="form-control"
                  style={{ flex: 1 }}
                />
              ) : (
                <p className="mb-0">{user[name] || "-"}</p>
              )}
            </div>
          ))}

          {/* Address */}
          <h5 className="text-secondary fw-bold mt-4 mb-3">Địa chỉ</h5>
          {addressFields.map(({ label, field }) => (
            <div className="mb-3 d-flex align-items-center" key={field}>
              <label
                className="form-label fw-semibold me-2 mb-0"
                style={{ minWidth: 140 }}
              >
                {label}:
              </label>
              {editMode ? (
                <input
                  type="text"
                  name={`address.${field}`}
                  value={address[field] || ""}
                  onChange={handleChange}
                  className="form-control"
                  style={{ flex: 1 }}
                />
              ) : (
                <p className="mb-0">{address[field] || "-"}</p>
              )}
            </div>
          ))}

          {/* Action buttons */}
          <div className="text-center mt-4">
            {editMode ? (
              <>
                <button
                  className="btn btn-success fw-semibold px-4 me-2"
                  onClick={handleSave}
                >
                  💾 Lưu thay đổi
                </button>
                <button
                  className="btn btn-secondary fw-semibold px-4"
                  onClick={handleEditToggle}
                >
                  Hủy
                </button>
              </>
            ) : (
              <button
                className="btn btn-warning fw-semibold px-4"
                onClick={handleEditToggle}
              >
                ✏️ Cập nhật thông tin
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
