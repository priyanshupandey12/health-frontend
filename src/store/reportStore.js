
import { create } from "zustand";
import { generateReportAPI, getWeeklyReportAPI } from "../services/report";

const useReportStore = create((set) => ({

  report:        null,
  status:        null,  
  remainingToday: 2,
  isLoading:     false,
  isPolling:     false,  
  error:         null,


  fetchReport: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getWeeklyReportAPI();
      set({
        report:    data.report || null,
        status:    data.status,
        isLoading: false,
      });
    } catch (err) {
      if (err.response?.status === 404) {
 
        set({ status: null, report: null, isLoading: false });
      } else {
        set({
          error:     err.response?.data?.message || "Failed to fetch report",
          isLoading: false,
        });
      }
    }
  },


  generateReport: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await generateReportAPI();

      if (data.alreadyExists) {

        set({
          report:    data.report,
          status:    "completed",
          isLoading: false,
        });
        return { success: true };
      }

      set({
        status:         "pending",
        remainingToday: data.remainingToday ?? 0,
        isLoading:      false,
      });

  
      useReportStore.getState().startPolling();

      return { success: true };
    } catch (err) {
      set({
        error:     err.response?.data?.message || "Failed to generate report",
        isLoading: false,
      });
      return { success: false };
    }
  },


  startPolling: () => {
    set({ isPolling: true });

    const interval = setInterval(async () => {
      try {
        const data = await getWeeklyReportAPI();

        if (data.status === "completed") {
          set({
            report:    data.report,
            status:    "completed",
            isPolling: false,
          });
          clearInterval(interval);
     
        }

        if (data.status === "failed") {
          set({ status: "failed", isPolling: false });
          clearInterval(interval);
       
        }
  

      } catch (_) {
        clearInterval(interval);
        set({ isPolling: false });
      }
    }, 10000);
 
  },

  clearError: () => set({ error: null }),
}));

export default useReportStore;