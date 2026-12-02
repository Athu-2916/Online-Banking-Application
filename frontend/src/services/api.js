
import axios from "axios";

const api = axios.create({
    baseURL: "https://online-banking-backend-vqe5.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
});

// Automatically authenticate protected admin API requests
api.interceptors.request.use(
    (config) => {
        const adminAuth = sessionStorage.getItem("adminAuth");

        if (
            adminAuth &&
            config.url?.startsWith("/admin/") &&
            config.url !== "/admin/login"
        ) {
            config.headers.Authorization = `Basic ${adminAuth}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
