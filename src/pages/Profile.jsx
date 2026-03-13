// src/pages/Profile.jsx
import { useState } from "react";
import { User, Weight, Ruler, Activity, Target, LogOut, Pencil, Check, X } from "lucide-react";
import Layout from "../components/Layout";
import useAuthStore from "../store/authStore";
import { useNavigate } from "react-router-dom";

const ACTIVITY_LABELS = {
  sedentary:   "Sedentary",
  light:       "Light",
  moderate:    "Moderate",
  active:      "Active",
  very_active: "Very Active",
};

const GOAL_LABELS = {
  lose_weight:  "Wajan Ghatana 📉",
  maintain:     "Wajan Maintain ⚖️",
  gain_weight:  "Wajan Badhana 📈",
  build_muscle: "Muscle Banana 💪",
};

const ACTIVITY_OPTIONS = ["sedentary", "light", "moderate", "active", "very_active"];
const GOAL_OPTIONS     = ["lose_weight", "maintain", "gain_weight", "build_muscle"];

export default function Profile() {
  const { user, updateProfile, logout, isLoading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const [editing, setEditing]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [form, setForm]         = useState({
    name:          user?.name          || "",
    age:           user?.age           || "",
    height:        user?.height        || "",
    weight:        user?.weight        || "",
    activityLevel: user?.activityLevel || "moderate",
    goal:          user?.goal          || "maintain",
  });

  const handleChange = (e) => {
    clearError();
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSelect = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSave = async () => {
    const result = await updateProfile({
      ...form,
      age:    parseInt(form.age),
      height: parseFloat(form.height),
      weight: parseFloat(form.weight),
    });
    if (result.success) {
      setEditing(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const handleCancel = () => {
    clearError();
    setEditing(false);
    setForm({
      name:          user?.name          || "",
      age:           user?.age           || "",
      height:        user?.height        || "",
      weight:        user?.weight        || "",
      activityLevel: user?.activityLevel || "moderate",
      goal:          user?.goal          || "maintain",
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  // BMI color
  const bmi      = user?.bmi || 0;
  const bmiColor =
    bmi < 18.5 ? "text-blue-500" :
    bmi < 25   ? "text-[#4ade80]" :
    bmi < 30   ? "text-amber-500" : "text-red-500";
  const bmiLabel =
    bmi < 18.5 ? "Underweight" :
    bmi < 25   ? "Healthy" :
    bmi < 30   ? "Overweight" : "Obese";

  return (
    <Layout>
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Profile</h1>
          <p className="text-sm text-gray-400 mt-0.5">Apni details manage karo</p>
        </div>
        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 hover:border-[#4ade80] rounded-xl text-sm font-semibold text-gray-600 hover:text-[#1a4a2e] transition-all"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-1.5 px-3 py-2 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4a2e] rounded-xl text-sm font-bold transition-all disabled:opacity-50"
            >
              <Check className="w-4 h-4" />
              {isLoading ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      {/* Success toast */}
      {success && (
        <div className="mb-4 p-3 bg-[#f0fdf4] border border-[#4ade80]/40 rounded-xl text-[#1a4a2e] text-sm font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-[#4ade80]" />
          Profile update ho gayi!
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* ── Avatar + Email ──────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#4ade80]/20 flex items-center justify-center text-3xl font-black text-[#1a4a2e]">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            {editing ? (
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="text-lg font-black text-gray-900 border-b-2 border-[#4ade80] focus:outline-none bg-transparent"
              />
            ) : (
              <p className="text-xl font-black text-gray-900">{user?.name}</p>
            )}
            <p className="text-sm text-gray-400 mt-0.5">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* ── Stats Grid ──────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {/* Age */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-xs text-gray-400 mb-1">Umar</p>
          {editing ? (
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full text-xl font-black text-gray-800 border-b-2 border-[#4ade80] focus:outline-none bg-transparent"
            />
          ) : (
            <p className="text-xl font-black text-gray-800">{user?.age}</p>
          )}
          <p className="text-xs text-gray-400">years</p>
        </div>

        {/* Weight */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-xs text-gray-400 mb-1">Wajan</p>
          {editing ? (
            <input
              type="number"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              className="w-full text-xl font-black text-gray-800 border-b-2 border-[#4ade80] focus:outline-none bg-transparent"
            />
          ) : (
            <p className="text-xl font-black text-gray-800">{user?.weight}</p>
          )}
          <p className="text-xs text-gray-400">kg</p>
        </div>

        {/* Height */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-xs text-gray-400 mb-1">Lambai</p>
          {editing ? (
            <input
              type="number"
              name="height"
              value={form.height}
              onChange={handleChange}
              className="w-full text-xl font-black text-gray-800 border-b-2 border-[#4ade80] focus:outline-none bg-transparent"
            />
          ) : (
            <p className="text-xl font-black text-gray-800">{user?.height}</p>
          )}
          <p className="text-xs text-gray-400">cm</p>
        </div>

        {/* BMI */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <p className="text-xs text-gray-400 mb-1">BMI</p>
          <p className={`text-xl font-black ${bmiColor}`}>{bmi}</p>
          <p className={`text-xs font-semibold ${bmiColor}`}>{bmiLabel}</p>
        </div>
      </div>

      {/* ── Daily Targets ────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
        <h3 className="font-bold text-gray-800 text-sm mb-4">Daily Targets</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Calories",  value: user?.dailyCalorieTarget, unit: "kcal", icon: "🔥" },
            { label: "Paani",     value: user?.dailyWaterTarget,   unit: "glasses", icon: "💧" },
          ].map(({ label, value, unit, icon }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-3.5 flex items-center gap-3">
              <span className="text-2xl">{icon}</span>
              <div>
                <p className="text-xs text-gray-400">{label}</p>
                <p className="text-lg font-black text-gray-800">
                  {value}
                  <span className="text-xs text-gray-400 font-normal ml-1">{unit}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3">
          * Targets automatically recalculate honge jab aap weight/activity update karein.
        </p>
      </div>

      {/* ── Activity Level ───────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
        <h3 className="font-bold text-gray-800 text-sm mb-3">Activity Level</h3>
        {editing ? (
          <div className="space-y-2">
            {ACTIVITY_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect("activityLevel", opt)}
                className={`w-full px-4 py-2.5 rounded-xl border-2 text-sm font-semibold text-left transition-all ${
                  form.activityLevel === opt
                    ? "border-[#4ade80] bg-[#f0fdf4] text-[#1a4a2e]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {ACTIVITY_LABELS[opt]}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-[#f0fdf4] rounded-xl">
            <Activity className="w-5 h-5 text-[#4ade80]" />
            <p className="font-semibold text-[#1a4a2e]">
              {ACTIVITY_LABELS[user?.activityLevel] || "—"}
            </p>
          </div>
        )}
      </div>

      {/* ── Goal ─────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-4">
        <h3 className="font-bold text-gray-800 text-sm mb-3">Goal</h3>
        {editing ? (
          <div className="grid grid-cols-2 gap-2">
            {GOAL_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect("goal", opt)}
                className={`py-3 px-3 rounded-xl border-2 text-sm font-semibold transition-all text-left ${
                  form.goal === opt
                    ? "border-[#4ade80] bg-[#f0fdf4] text-[#1a4a2e]"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
              >
                {GOAL_LABELS[opt]}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-[#f0fdf4] rounded-xl">
            <Target className="w-5 h-5 text-[#4ade80]" />
            <p className="font-semibold text-[#1a4a2e]">
              {GOAL_LABELS[user?.goal] || "—"}
            </p>
          </div>
        )}
      </div>

      {/* ── Logout ───────────────────────────────────── */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-3.5 border-2 border-red-200 hover:bg-red-50 text-red-500 font-bold rounded-xl text-sm transition-all mt-2"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </Layout>
  );
}