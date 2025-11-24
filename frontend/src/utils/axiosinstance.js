import axios from "axios";
import { BASE_URL } from "./apipath";

const axiosInstance=axios.create({
    baseURL:BASE_URL,
    headers:{
        "Content-Type":"application/json",
        Accept:"application/json",
    },
});

axiosInstance.interceptors.request.use((config=>{
    const token=localStorage.getItem("token");
    if(token){
        config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
}), (error)=>{
    return Promise.reject(error);
});

axiosInstance.interceptors.response.use((response)=>{
    return response;
}, (error)=>{
    if(error.response){
    if(error.response.status===401){
        localStorage.removeItem("token");
        window.location.href="/login";
    }
    else if(error.response.status===500){
        console.error("Server Error:", error.response.data);
    }
    }
    else if(error.code==="ECONNABORTED" || error.message==="Network Error"){
        console.error("Network Error: Please check your internet connection.");
    }
    return Promise.reject(error);
});

export default axiosInstance;