import { create } from "zustand";
import {
  loginAPI,
  registerAPI,
  getMeAPI,
  logoutAPI,
  updateProfileAPI,
} from "../services/auth";

const useAuthStore = create((set,get) => ({

  user:            null,
  isAuthenticated: false,
  isLoading:       false,
  error:           null,
  hasCheckedAuth: false,


  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const data = await loginAPI(credentials);
      set({
        user:            data.user,
        isAuthenticated: true,
        isLoading:       false,
      });
      return { success: true };
    } catch (err) {
      set({
        error:     err.response?.data?.message || "Login failed",
        isLoading: false,
      });
      return { success: false };
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await registerAPI(userData);
      set({
        user:            data.user,
        isAuthenticated: true,
        isLoading:       false,
      });
      return { success: true };
    } catch (err) {
      set({
        error:     err.response?.data?.message || "Register failed",
        isLoading: false,
      });
      return { success: false };
    }
  },

  logout: async () => {
    try {
      await logoutAPI();

    } catch (_) {}
    set({
      user:            null,
      isAuthenticated: false,
      error:           null,
    });
  },

   getMe: async () => {
    if (get().hasCheckedAuth) return;  
    set({ isLoading: true });
    try {
      const data = await getMeAPI();
      set({ user: data.user, isAuthenticated: true, isLoading: false, hasCheckedAuth: true });
    } catch (_) {
      set({ user: null, isAuthenticated: false, isLoading: false, hasCheckedAuth: true });
    }
  },

  updateProfile: async (updates) => {
    set({ isLoading: true, error: null });
    try {
      const data = await updateProfileAPI(updates);
      set({ user: data.user, isLoading: false });
      return { success: true };
    } catch (err) {
      set({
        error:     err.response?.data?.message || "Update failed",
        isLoading: false,
      });
      return { success: false };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;