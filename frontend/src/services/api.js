import axios from "axios";

//import.meta.env.VITE_BASE_URL || "

const api = axios.create({
        baseURL: "http://localhost:3000",
        headers: {
                "Content-Type": "application/json"
        }
});

api.interceptors.request.use(
        (config)=>{
                const token = localStorage.getItem("token");

                if(token){
                        config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
        },
        (error) => Promise.reject(error)
);

api.interceptors.response.use(
        (response) => response,
        (error)=>{
                // Login/register return 401 for wrong email or password.
                // That is not an expired session, so don't reload the page for them.
                const url = error.config?.url || "";
                const isAuthRequest = url.includes("/api/auth/login") || url.includes("/api/auth/register");

                if(error.response?.status === 401 && !isAuthRequest){
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        window.location.href = "/login";
                }
                return Promise.reject(error);
        }
);

export default api;