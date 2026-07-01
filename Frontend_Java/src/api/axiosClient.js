import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:8080",
});

// ✅ Tự động thêm JWT token vào header
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Tự động xử lý lỗi 401 (Unauthorized)
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // ❌ Đừng xóa token tự động
      console.warn("Token hết hạn hoặc không hợp lệ.");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
