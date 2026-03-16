import { create } from "zustand";
import {
  getTodayAPI,
  getHistoryAPI,
  addMealAPI,
  editMealAPI,
  deleteMealAPI,
  updateWaterAPI,
} from "../services/record";
import useAuthStore from "./authStore"; 


const getUserRDA = () => {
  const user = useAuthStore.getState().user;
  if (!user) return null;
  return {
    calories: user.dailyCalorieTarget,
    protein:  user.macroTargets?.protein || 50,
    carbs:    user.macroTargets?.carbs   || 250,
    fats:     user.macroTargets?.fats    || 55,
    fiber:    user.macroTargets?.fiber   || 28,
  };
};

const useRecordStore = create((set, get) => ({

  todayRecord:   null,
  meals: {
    pre_breakfast: [],
    breakfast:     [],
    lunch:         [],
    dinner:        [],
    snack:         [],
  },
  totals:        null,
  rdaCompletion: null,
  rda:           null,
  dietScore:     0,
  waterIntake:   0,
  waterTarget:   8,
  history:       [],
  isLoading:     false,
  error:         null,

  fetchToday: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getTodayAPI();
      const rec  = data.record;
      set({
        todayRecord:   rec,
        meals:         rec.meals,
        totals:        rec.totals,
        rdaCompletion: rec.rdaCompletion,
        rda:           getUserRDA(), 
        dietScore:     rec.dietScore,
        waterIntake:   rec.waterIntake,
        waterTarget:   rec.waterTarget,
        isLoading:     false,
      });
    } catch (err) {
      set({
        error:     err.response?.data?.message || "Failed to fetch today",
        isLoading: false,
      });
    }
  },

  addMeal: async (mealData) => {
    set({ isLoading: true, error: null });
    try {
      const data    = await addMealAPI(mealData);
      const entry   = data.entry;
      const summary = data.recordSummary;
      set((state) => ({
        meals: {
          ...state.meals,
          [entry.mealType]: [...state.meals[entry.mealType], entry],
        },
        totals:        summary.totals,
        rdaCompletion: summary.rdaCompletion,
        dietScore:     summary.dietScore,
        isLoading:     false,
      }));
      return { success: true };
    } catch (err) {
      set({ error: err.response?.data?.message || "Failed to add meal", isLoading: false });
      return { success: false };
    }
  },

  editMeal: async (mealId, mealType, updates) => {
    set({ isLoading: true, error: null });
    try {
      const data    = await editMealAPI(mealId, updates);
      const updated = data.entry;
      const summary = data.recordSummary;
      set((state) => ({
        meals: {
          ...state.meals,
          [mealType]: state.meals[mealType].map((e) => e._id === mealId ? updated : e),
        },
        totals:        summary.totals,
        rdaCompletion: summary.rdaCompletion,
        dietScore:     summary.dietScore,
        isLoading:     false,
      }));
      return { success: true };
    } catch (err) {
      set({ error: err.response?.data?.message || "Failed to edit meal", isLoading: false });
      return { success: false };
    }
  },

  deleteMeal: async (mealId, mealType) => {
    set({ isLoading: true, error: null });
    try {
      const data    = await deleteMealAPI(mealId);
      const summary = data.recordSummary;
      set((state) => ({
        meals: {
          ...state.meals,
          [mealType]: state.meals[mealType].filter((e) => e._id !== mealId),
        },
        totals:        summary.totals,
        rdaCompletion: summary.rdaCompletion,
        dietScore:     summary.dietScore,
        isLoading:     false,
      }));
      return { success: true };
    } catch (err) {
      set({ error: err.response?.data?.message || "Failed to delete meal", isLoading: false });
      return { success: false };
    }
  },

  updateWater: async (glasses) => {
    try {
      const data = await updateWaterAPI(glasses);
      set({ waterIntake: data.waterIntake, waterTarget: data.waterTarget });
      return { success: true };
    } catch (err) {
      set({ error: err.response?.data?.message || "Failed to update water" });
      return { success: false };
    }
  },

  fetchHistory: async (days = 7) => {
    set({ isLoading: true, error: null });
    try {
      const data = await getHistoryAPI(days);
      set({ history: data.data, isLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || "Failed to fetch history", isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
}));

export default useRecordStore;