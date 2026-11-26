import axiosInstance from "../../services/axiosInstance";

const authAPI = {
  register: (data) => axiosInstance.post("/auth/register", data),
  login: (data) => axiosInstance.post("/auth/login", data),
  me: () => axiosInstance.get("/auth/me"),
  refresh: () => axiosInstance.post("/auth/refresh"),
  logout: () => axiosInstance.post("/auth/logout"),
};

export default authAPI;
