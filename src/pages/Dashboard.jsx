
import { useEffect } from "react";
import Layout from "../components/Layout";
import MealSection from "../components/dashboard/MealSection";
import NutritionSummary from "../components/dashboard/NutritionSummary";
import WaterTracker from "../components/dashboard/waterIntake";
import useRecordStore from "../store/recordStore";
import useAuthStore from "../store/authStore";

const MEAL_TYPES = ["pre_breakfast", "breakfast", "lunch", "dinner", "snack"];

export default function Dashboard() {
  const { fetchToday, meals, dietScore, isLoading } = useRecordStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchToday();
  }, []);

  // Today's date IST format
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day:     "numeric",
    month:   "long",
    timeZone: "Asia/Kolkata",
  });

  return (
    <Layout>
      {/* ── Header ──────────────────────────────────── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">
            Namaste, {user?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">{today}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Diet Score</p>
          <p className="text-2xl font-black text-[#1a4a2e]">{dietScore}<span className="text-sm text-gray-400">/100</span></p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-[#4ade80] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* ── Left — Meals ───────────────────────── */}
          <div className="lg:col-span-2 space-y-3">
            {MEAL_TYPES.map((type) => (
              <MealSection
                key={type}
                mealType={type}
                entries={meals[type] || []}
              />
            ))}
          </div>

          {/* ── Right — Summary + Water ─────────────── */}
          <div className="space-y-3">
            <NutritionSummary />
            <WaterTracker />
          </div>

        </div>
      )}
    </Layout>
  );
}