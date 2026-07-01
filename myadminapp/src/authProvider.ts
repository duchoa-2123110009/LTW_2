import { AuthProvider } from "react-admin";
import axios from "axios";

interface LoginParams {
  username: string;
  password: string;
}

interface CheckParamsErr {
  status: number;
}

const API_URL = "http://localhost:8080/api";

export const authProvider: AuthProvider = {
  // ================= LOGIN =================
  login: async ({ username, password }: LoginParams) => {
    try {
      const response = await axios.post(
        `${API_URL}/login`,
        {
          email: username,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Login Response:", response.data);

      // Backend trả về:
      // {
      //   success: true,
      //   message: "...",
      //   token: "eyJ..."
      // }

      const token = response.data.token;

      if (!token) {
        console.error("Không tìm thấy token:", response.data);
        return Promise.reject(
          new Error("Không nhận được token từ server")
        );
      }

      // Lưu token
      localStorage.setItem("jwt-token", token);
      localStorage.setItem("username", username);

      try {
        const userResponse = await axios.get(
          `${API_URL}/public/users/email/${username}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("User Response:", userResponse.data);

        const cartId = userResponse.data?.cart?.cartId;

        if (cartId) {
          localStorage.setItem("cartId", cartId.toString());
        }
      } catch (err) {
        console.warn("Không lấy được cartId:", err);
      }

      return Promise.resolve();
    } catch (error) {
      console.error("Login Error:", error);
      return Promise.reject(
        new Error("Sai tài khoản hoặc mật khẩu")
      );
    }
  },

  // ================= LOGOUT =================
  logout: async () => {
    localStorage.removeItem("jwt-token");
    localStorage.removeItem("username");
    localStorage.removeItem("cartId");

    return Promise.resolve();
  },

  // ================= CHECK ERROR =================
  checkError: ({ status }: CheckParamsErr) => {
    if (status === 401 || status === 403) {
      localStorage.removeItem("jwt-token");
      localStorage.removeItem("username");
      localStorage.removeItem("cartId");

      return Promise.reject();
    }

    return Promise.resolve();
  },

  // ================= CHECK AUTH =================
  checkAuth: () => {
    const token = localStorage.getItem("jwt-token");

    if (token) {
      return Promise.resolve();
    }

    return Promise.reject();
  },

  // ================= GET PERMISSIONS =================
  getPermissions: async () => {
    return Promise.resolve();
  },

  // ================= GET IDENTITY =================
  getIdentity: async () => {
    const username = localStorage.getItem("username");

    return Promise.resolve({
      id: username || "user",
      fullName: username || "User",
    });
  },
};

export default authProvider;