import axiosInstance from "../utils/api";


export const searchFoodsAPI = async (query, limit = 10) => {
  const response = await axiosInstance.get("/foods/search", {
    params: { q: query, limit },

  });
  return response.data;

};


export const getFoodByIdAPI = async (id) => {
  const response = await axiosInstance.get(`/foods/${id}`);
  return response.data;
};


export const getFoodPortionsAPI = async (id) => {
  const response = await axiosInstance.get(`/foods/${id}/portions`);
  return response.data;
 
};