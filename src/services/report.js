
import axiosInstance from "../utils/api";


export const generateReportAPI = async () => {
  const response = await axiosInstance.post("/weekly/generate");
  return response.data;

};

export const getWeeklyReportAPI = async () => {
  const response = await axiosInstance.get("/weekly/");
  return response.data;
};