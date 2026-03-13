import axiosInstance from "../utils/api";


export const getTodayAPI = async () => {
  const response = await axiosInstance.get("/record/today");
  return response.data;
};


export const getByDateAPI = async (date) => {
  const response = await axiosInstance.get(`/record/${date}`);
  return response.data;
};


export const getHistoryAPI = async (days = 7) => {
  const response = await axiosInstance.get("/record/history", {
    params: { days },
  });
  return response.data;

};


export const addMealAPI = async (mealData) => {
  const response = await axiosInstance.post("/meals/today/", mealData);
  return response.data;

};


export const editMealAPI = async (mealId, updates) => {
  const response = await axiosInstance.patch(`/meals/today/${mealId}`, updates);
  return response.data;
};


export const deleteMealAPI = async (mealId) => {
  const response = await axiosInstance.delete(`/meals/today/${mealId}`);
  return response.data;
};


export const updateWaterAPI = async (waterIntake) => {
  const response = await axiosInstance.patch("/meals/today/water", { waterIntake });
  return response.data;

};