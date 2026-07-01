import React, { useState } from "react";
import axiosClient from "../../api/axiosClient";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo1 from "../../assets/images/logo1.png";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.includes("@")) {
      toast.warn("Email phải chứa ký tự '@' hợp lệ!", { icon: false });
      return;
    }

    try {
      const res = await axiosClient.post("/api/login", form);

      const token =
        res.data["jwt-token"] ||
        res.data.token ||
        res.data.jwt ||
        res.data.accessToken;

      if (!token) {
        toast.error("Không tìm thấy token trong phản hồi!", { icon: false });
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("email", form.email);

      axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      const userRes = await axiosClient.get(
        `/api/public/users/email/${form.email}`
      );

      console.log("📦 Thông tin user:", userRes.data);

      let bookingCartId =
        userRes.data.bookingCartId ||
        userRes.data.bookingCart?.bookingCartId ||
        userRes.data.userBookingCart?.bookingCartId ||
        null;

      if (bookingCartId) {
        localStorage.setItem("bookingCartId", bookingCartId);
      }

      toast.success("Đăng nhập thành công!", { icon: false });
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      toast.error("Email hoặc mật khẩu không đúng!", { icon: false });
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        icon={false}
      />

      <section
        className="py-5 d-flex align-items-center justify-content-center"
        style={{
          minHeight: "calc(100vh - 150px)",
          background: "linear-gradient(135deg, #f8f9fa 0%, #e9f0ff 100%)",
        }}
      >
        <div className="container">
          <div
            className="card border-0 mx-auto"
            style={{
              maxWidth: "420px",
              borderRadius: "10px",
              background: "#fff",
              boxShadow:
                "0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.08)",
            }}
          >
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <img
                  src={logo1}
                  alt=" Logo"
                  style={{ height: "40px" }}
                  className="me-2"
                />
                <h4 className="fw-bold text-dark mb-0">Đăng nhập</h4>
                <p className="text-muted small mb-0">
                  Chào mừng bạn quay lại KBBG
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control py-2"
                    placeholder="Nhập email của bạn"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control py-2"
                    placeholder="Nhập mật khẩu"
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100 py-2 fw-semibold"
                  style={{
                    backgroundColor: "#FFD700",
                    color: "#000",
                    border: "none",
                    borderRadius: "6px",
                    transition: "all 0.3s ease",
                  }}
                >
                  Đăng nhập
                </button>
              </form>

              <div className="text-center mt-3">
                <button
                  type="button"
                  className="small text-primary fw-normal bg-transparent border-0"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    toast.info("Tính năng đang phát triển!", { icon: false })
                  }
                >
                  Quên mật khẩu?
                </button>
              </div>

              <hr className="my-4" />

              <p className="text-center mb-0">
                Bạn chưa có tài khoản?{" "}
                <Link
                  to="/account/register"
                  className="text-primary fw-semibold"
                >
                  Đăng ký ngay
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
