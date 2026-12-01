
import axios from "axios";

const api = axios.create({
    baseURL: "https://online-banking-backend-vqe5.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export default api;
