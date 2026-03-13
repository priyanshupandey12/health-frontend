
import axiosInstance from "../utils/api";


export const generateReportAPI = async () => {
  const response = await axiosInstance.post("/reports/weekly/generate");
  return response.data;

};

export const getWeeklyReportAPI = async () => {
  const response = await axiosInstance.get("/reports/weekly");
  return response.data;
};