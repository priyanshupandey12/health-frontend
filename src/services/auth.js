
import axiosInstance from "../utils/api";


export const registerAPI = async (userData) => {
  const response = await axiosInstance.post("/users/signup", userData);
  return response.data;
};


export const loginAPI = async ({ email, password }) => {
  const response = await axiosInstance.post("/users/login", { email, password });
  return response.data;

};

export const logoutAPI=async()=>{
    const response = await axiosInstance.post("/users/logout");
  return response.data;
}


export const getMeAPI = async () => {
  const response = await axiosInstance.get("/users/profile");
  return response.data;

};


export const updateProfileAPI = async (updates) => {
  const response = await axiosInstance.patch("/users/profile", updates);
  return response.data;
};