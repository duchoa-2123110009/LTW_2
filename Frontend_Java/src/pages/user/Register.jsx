// import React, { useState } from "react";
// import axiosClient from "../../api/axiosClient";
// import { useNavigate, Link } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import logo1 from "../../assets/images/logo1.png";


// const Register = () => {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     mobileNumber: "",
//     email: "",
//     password: "",
//     street: "147,Phuoc Long B",
//     buildingName: "Cao Dang Cong Thuong",
//     city: "Thanh Pho Ho Chi Minh",
//     state: "Thanh Pho Thu Duc",
//     country: "Viet Nam",
//     pincode: "123456",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Validate trước khi gửi
//     if (!form.email.includes("@")) {
//       toast.warn("⚠️ Email phải hợp lệ (chứa ký tự @)!");
//       return;
//     }
//     if (form.password.length < 6) {
//       toast.warn("⚠️ Mật khẩu tối thiểu 6 ký tự!");
//       return;
//     }
//     if (form.firstName.length < 2 || form.lastName.length < 2) {
//       toast.warn("⚠️ Họ và tên phải dài ít nhất 2 ký tự!");
//       return;
//     }

//     // Tạo payload đúng format backend
//     const payload = {
//       firstName: form.firstName,
//       lastName: form.lastName,
//       mobileNumber: form.mobileNumber,
//       email: form.email,
//       password: form.password,
//       roles: [
//         {
//           roleId: 101,
//           roleName: "ADMIN", // hoặc "USER" tùy quyền mặc định
//         },
//       ],
//       address: {
//         street: form.street,
//         buildingName: form.buildingName,
//         city: form.city,
//         state: form.state,
//         country: form.country,
//         pincode: form.pincode,
//       },
//     };

//     axiosClient
//       .post("/api/register", payload)
//       .then(() => {
//         toast.success("🎉 Đăng ký thành công!");
//         setTimeout(() => navigate("/account/login"), 1500);
//       })
//       .catch((err) => {
//         console.error("Lỗi đăng ký:", err);

//         // Xử lý chi tiết lỗi trả về từ backend
//         if (err.response && err.response.status === 400) {
//           const msg =
//             err.response.data?.message ||
//             err.response.data?.error ||
//             "❌ Dữ liệu không hợp lệ, vui lòng kiểm tra lại!";
//           toast.error(msg);
//         } else if (err.response && err.response.status === 409) {
//           toast.error("⚠️ Email đã được sử dụng!");
//         } else {
//           toast.error("🚫 Lỗi máy chủ, vui lòng thử lại sau!");
//         }
//       });
//   };

//   return (
//     <>
//       <ToastContainer
//         position="top-right"
//         autoClose={2500}
//         hideProgressBar={false}
//         newestOnTop={false}
//         closeOnClick
//         pauseOnHover
//         draggable
//         theme="colored"
//       />

//       <section
//         className="py-5 d-flex align-items-center justify-content-center"
//         style={{
//           minHeight: "calc(100vh - 150px)",
//           background: "linear-gradient(135deg, #f8f9fa 0%, #e9f0ff 100%)",
//         }}
//       >
//         <div className="container">
//           <div
//             className="card border-0 mx-auto"
//             style={{
//               maxWidth: "600px",
//               borderRadius: "10px",
//               background: "#fff",
//               boxShadow:
//                 "0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.08)",
//             }}
//           >
//             <div className="card-body p-4">
//               {/* Header */}
//               <div className="text-center mb-4">
//                 <img
//                 src={logo1}
//                 alt=" Logo"
//                 style={{ height: "40px" }}
//               className="me-2"
// />
//                 <h4 className="fw-bold text-dark mb-0">Đăng ký</h4>
//                 <p className="text-muted small mb-0">
//                   Tạo tài khoản để mua sắm dễ dàng hơn
//                 </p>
//               </div>

//               {/* Form */}
//               <form onSubmit={handleSubmit}>
//                 <div className="row">
//                   <div className="col-md-6 mb-3">
//                     <input
//                       type="text"
//                       className="form-control py-2"
//                       placeholder="Họ"
//                       value={form.lastName}
//                       onChange={(e) =>
//                         setForm({ ...form, lastName: e.target.value })
//                       }
//                       required
//                     />
//                   </div>
//                   <div className="col-md-6 mb-3">
//                     <input
//                       type="text"
//                       className="form-control py-2"
//                       placeholder="Tên"
//                       value={form.firstName}
//                       onChange={(e) =>
//                         setForm({ ...form, firstName: e.target.value })
//                       }
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="text"
//                     className="form-control py-2"
//                     placeholder="Số điện thoại"
//                     value={form.mobileNumber}
//                     onChange={(e) =>
//                       setForm({ ...form, mobileNumber: e.target.value })
//                     }
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="email"
//                     className="form-control py-2"
//                     placeholder="Email"
//                     value={form.email}
//                     onChange={(e) =>
//                       setForm({ ...form, email: e.target.value })
//                     }
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <input
//                     type="password"
//                     className="form-control py-2"
//                     placeholder="Mật khẩu"
//                     value={form.password}
//                     onChange={(e) =>
//                       setForm({ ...form, password: e.target.value })
//                     }
//                     required
//                   />
//                 </div>

//                 <hr className="my-3" />
//                 <h6 className="text-muted mb-2">Địa chỉ giao hàng</h6>

//                 <div className="mb-3">
//                   <input
//                     type="text"
//                     className="form-control py-2"
//                     placeholder="Tên tòa nhà / Chung cư"
//                     value={form.buildingName}
//                     onChange={(e) =>
//                       setForm({ ...form, buildingName: e.target.value })
//                     }
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <input
//                     type="text"
//                     className="form-control py-2"
//                     placeholder="Số nhà, đường"
//                     value={form.street}
//                     onChange={(e) => setForm({ ...form, street: e.target.value })}
//                   />
//                 </div>
//                 <div className="row">
//                   <div className="col-md-6 mb-3">
//                     <input
//                       type="text"
//                       className="form-control py-2"
//                       placeholder="Thành phố"
//                       value={form.city}
//                       onChange={(e) => setForm({ ...form, city: e.target.value })}
//                     />
//                   </div>
//                   <div className="col-md-6 mb-3">
//                     <input
//                       type="text"
//                       className="form-control py-2"
//                       placeholder="Tỉnh / Bang"
//                       value={form.state}
//                       onChange={(e) => setForm({ ...form, state: e.target.value })}
//                     />
//                   </div>
//                 </div>
//                 <div className="row">
//                   <div className="col-md-6 mb-3">
//                     <input
//                       type="text"
//                       className="form-control py-2"
//                       placeholder="Mã bưu chính"
//                       value={form.pincode}
//                       onChange={(e) =>
//                         setForm({ ...form, pincode: e.target.value })
//                       }
//                     />
//                   </div>
//                   <div className="col-md-6 mb-3">
//                     <input
//                       type="text"
//                       className="form-control py-2"
//                       placeholder="Quốc gia"
//                       value={form.country}
//                       onChange={(e) =>
//                         setForm({ ...form, country: e.target.value })
//                       }
//                     />
//                   </div>
//                 </div>

//                 <button
//                   type="submit"
//                   className="btn w-100 py-2 fw-semibold mt-2"
//                   style={{
//                     backgroundColor: "#FFD700",
//                     color: "#000",
//                     border: "none",
//                     borderRadius: "6px",
//                     transition: "0.3s ease",
//                   }}
//                 >
//                   Đăng ký
//                 </button>
//               </form>

//               <hr className="my-4" />
//               <p className="text-center mb-0">
//                 Đã có tài khoản?{" "}
//                 <Link to="/account/login" className="text-primary fw-semibold">
//                   Đăng nhập ngay
//                 </Link>
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Register;
import React, { useState } from "react";
import axiosClient from "../../api/axiosClient";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo1 from "../../assets/images/logo1.png";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    mobileNumber: "",
    email: "",
    password: "",
    roleName: "USER",
    buildingName: "",
    street: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  });

  // ================= VALIDATE =================
  const validateForm = () => {
if (!form.lastName.trim())
  return toast.warn("⚠️ Vui lòng nhập họ!"), false;

if (!/^[A-Za-zÀ-ỹ\s]+$/.test(form.lastName))
  return toast.warn("⚠️ Họ không được chứa số hoặc ký tự đặc biệt!"), false;

if (!form.firstName.trim())
  return toast.warn("⚠️ Vui lòng nhập tên!"), false;

if (!/^[A-Za-zÀ-ỹ\s]+$/.test(form.firstName))
  return toast.warn("⚠️ Tên không được chứa số hoặc ký tự đặc biệt!"), false;

    if (form.lastName.length < 2 || form.firstName.length < 2)
      return toast.warn("⚠️ Họ và tên phải ≥ 2 ký tự!"), false;

    if (!form.mobileNumber.trim())
      return toast.warn("⚠️ Vui lòng nhập số điện thoại!"), false;

    if (!/^(0|\+84)[0-9]{8,9}$/.test(form.mobileNumber))
      return toast.warn("⚠️ Số điện thoại không hợp lệ!"), false;

    if (!form.email.trim())
      return toast.warn("⚠️ Vui lòng nhập email!"), false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return toast.warn("⚠️ Email không đúng định dạng!"), false;

    if (!form.password)
      return toast.warn("⚠️ Vui lòng nhập mật khẩu!"), false;

    if (form.password.length < 6)
      return toast.warn("⚠️ Mật khẩu phải ≥ 6 ký tự!"), false;

    if (!form.buildingName.trim() || form.buildingName.length < 5)
      return toast.warn("⚠️ Tên tòa nhà phải ≥ 5 ký tự!"), false;

    if (!form.street.trim())
      return toast.warn("⚠️ Vui lòng nhập số nhà, tên đường!"), false;

    if (!form.city.trim() || form.city.length < 4)
      return toast.warn("⚠️ Thành phố phải ≥ 4 ký tự!"), false;

    if (!form.state.trim())
      return toast.warn("⚠️ Vui lòng nhập tỉnh / thành!"), false;

    if (!form.country.trim())
      return toast.warn("⚠️ Vui lòng nhập quốc gia!"), false;

    if (!form.pincode.trim())
      return toast.warn("⚠️ Vui lòng nhập mã bưu chính!"), false;

    return true;
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      mobileNumber: form.mobileNumber,
      email: form.email,
      password: form.password,
      roleName: form.roleName,
      address: {
        buildingName: form.buildingName,
        street: form.street,
        city: form.city,
        state: form.state,
        country: form.country,
        pincode: form.pincode,
      },
    };

    axiosClient
      .post("/api/register", payload)
      .then(() => {
        toast.success("🎉 Đăng ký thành công!");
        setTimeout(() => navigate("/account/login"), 1500);
      })
      .catch((err) => {
        console.error("REGISTER ERROR:", err.response?.data);
        const errors = err.response?.data;
        if (errors && typeof errors === "object") {
          Object.values(errors).forEach((msg) => toast.error(msg));
        } else {
          toast.error("🚫 Đăng ký thất bại!");
        }
      });
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />

      <section
        className="py-5 d-flex align-items-center justify-content-center"
        style={{ minHeight: "100vh", background: "#f4f6ff" }}
      >
        <div className="container">
          <div className="card mx-auto shadow" style={{ maxWidth: 600 }}>
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <img src={logo1} alt="logo" height={40} />
                <h4 className="fw-bold mt-2">Đăng ký</h4>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input
                      className="form-control"
                      placeholder="Họ"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({ ...form, lastName: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <input
                      className="form-control"
                      placeholder="Tên"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({ ...form, firstName: e.target.value })
                      }
                    />
                  </div>
                </div>

                <input
                  className="form-control mb-3"
                  placeholder="Số điện thoại"
                  value={form.mobileNumber}
                  onChange={(e) =>
                    setForm({ ...form, mobileNumber: e.target.value })
                  }
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Mật khẩu"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />

                <select
                  className="form-control mb-3"
                  value={form.roleName}
                  onChange={(e) =>
                    setForm({ ...form, roleName: e.target.value })
                  }
                >
                  <option value="USER">Người dùng (USER)</option>
                  <option value="ADMIN">Quản trị (ADMIN)</option>
                </select>

                <hr />
                <h6 className="text-muted">Địa chỉ giao hàng</h6>

                <input
                  className="form-control mb-3"
                  placeholder="Tên tòa nhà / Chung cư"
                  value={form.buildingName}
                  onChange={(e) =>
                    setForm({ ...form, buildingName: e.target.value })
                  }
                />

                <input
                  className="form-control mb-3"
                  placeholder="Số nhà, tên đường"
                  value={form.street}
                  onChange={(e) =>
                    setForm({ ...form, street: e.target.value })
                  }
                />

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input
                      className="form-control"
                      placeholder="Thành phố"
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <input
                      className="form-control"
                      placeholder="Tỉnh / Thành"
                      value={form.state}
                      onChange={(e) =>
                        setForm({ ...form, state: e.target.value })
                      }
                    />
                  </div>
                </div>

                <input
                  className="form-control mb-3"
                  placeholder="Quốc gia"
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                />

                <input
                  className="form-control mb-3"
                  placeholder="Mã bưu chính"
                  value={form.pincode}
                  onChange={(e) =>
                    setForm({ ...form, pincode: e.target.value })
                  }
                />

                <button className="btn btn-warning w-100 fw-bold">
                  Đăng ký
                </button>
              </form>

              <p className="text-center mt-3">
                Đã có tài khoản? <Link to="/account/login">Đăng nhập</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Register;
