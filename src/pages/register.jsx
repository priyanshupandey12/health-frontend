import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User, Leaf, ChevronRight, ChevronLeft } from "lucide-react";
import useAuthStore from "../store/authStore";


const STEPS = ["Account", "Body Stats", "Your Goal"];

const ACTIVITY_OPTIONS = [
  { value: "sedentary",  label: "Sedentary",  desc: "Bahut kam movement" },
  { value: "light",      label: "Light",       desc: "Thodi walk/exercise" },
  { value: "moderate",   label: "Moderate",    desc: "3-5 din exercise" },
  { value: "active",     label: "Active",      desc: "Roz exercise" },
  { value: "very_active",label: "Very Active", desc: "Intense daily training" },
];

const GOAL_OPTIONS = [
  { value: "lose_weight",    label: "Wajan Ghatana",  emoji: "📉" },
  { value: "maintain",       label: "Wajan Maintain",  emoji: "⚖️" },
  { value: "gain_weight",    label: "Wajan Badhana",  emoji: "📈" },
  { value: "build_muscle",   label: "Muscle Banana",  emoji: "💪" },
];

export default function Register() {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();

  const [step, setStep] = useState(0);
  const [showPassword, setShowPass] = useState(false);

  const [form, setForm] = useState({
    name:          "",
    email:         "",
    password:      "",
    age:           "",
    gender:        "",
    height:        "",
    weight:        "",
    activityLevel: "",
    goal:          "",
  });

  const handleChange = (e) => {
    clearError();
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSelect = (field, value) => {
    clearError();
    setForm({ ...form, [field]: value });
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  // ── Step validation ────────────────────────────────────────
  const canProceed = () => {
    if (step === 0) return form.name && form.email && form.password.length >= 6;
    if (step === 1) return form.age && form.gender && form.height && form.weight;
    if (step === 2) return form.activityLevel && form.goal;
    return false;
  };

  const handleSubmit = async () => {
    const payload = {
      ...form,
      age:    parseInt(form.age),
      height: parseFloat(form.height),
      weight: parseFloat(form.weight),
    };
    const result = await register(payload);
    if (result.success) navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">

      {/* ── Left Panel ─────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-[45%] relative flex-col justify-between p-12 overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #1a4a2e 0%, #2d6a4f 40%, #3a8a5f 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200')`,
            backgroundSize:  "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a4a2e] via-transparent to-transparent" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-11 h-11 bg-[#4ade80] rounded-xl flex items-center justify-center">
            <Leaf className="w-6 h-6 text-[#1a4a2e]" strokeWidth={2.5} />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">Aahar</span>
        </div>

        {/* Steps indicator */}
        <div className="relative z-10">
          <h1 className="text-4xl font-black text-white leading-tight mb-10">
            Shuru karo apna<br />
            <span className="text-[#4ade80]">health safar.</span>
          </h1>

          <div className="space-y-4">
            {STEPS.map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < step  ? "bg-[#4ade80] text-[#1a4a2e]" :
                  i === step ? "bg-white text-[#1a4a2e]" :
                               "bg-white/20 text-white/50"
                }`}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span className={`text-sm font-medium transition-all ${
                  i === step ? "text-white" : "text-white/50"
                }`}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/40 text-xs">
          © 2026 Aahar
        </div>
      </div>

      {/* ── Right Panel ────────────────────────────────── */}
      <div className="flex-1 flex flex-col bg-white px-8 py-10 sm:px-14">

        {/* Mobile logo */}
        <div className="flex items-center gap-2 lg:hidden mb-6">
          <div className="w-9 h-9 bg-[#4ade80] rounded-xl flex items-center justify-center">
            <Leaf className="w-5 h-5 text-[#1a4a2e]" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-[#1a4a2e] text-lg">Aahar</span>
        </div>

        {/* Mobile step indicator */}
        <div className="flex gap-2 lg:hidden mb-6">
          {STEPS.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${
              i <= step ? "bg-[#4ade80]" : "bg-gray-200"
            }`} />
          ))}
        </div>

        <div className="flex-1 flex items-center">
          <div className="w-full max-w-md mx-auto">

            {/* Error */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* ── STEP 0 — Account ─────────────────────── */}
            {step === 0 && (
              <div>
                <h2 className="text-3xl font-black text-gray-900">Account Banao</h2>
                <p className="mt-1 text-gray-500 text-sm">Apni basic details bharo</p>

                <div className="mt-8 space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Poora Naam
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Priya Sharma"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Min. 6 characters"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full pl-11 pr-12 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 1 — Body Stats ──────────────────── */}
            {step === 1 && (
              <div>
                <h2 className="text-3xl font-black text-gray-900">Body Stats</h2>
                <p className="mt-1 text-gray-500 text-sm">Calorie target calculate karne ke liye</p>

                <div className="mt-8 space-y-5">
                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Gender</label>
                    <div className="grid grid-cols-2 gap-3">
                      {["male", "female"].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => handleSelect("gender", g)}
                          className={`py-3 rounded-xl border-2 text-sm font-semibold capitalize transition-all ${
                            form.gender === g
                              ? "border-[#4ade80] bg-[#f0fdf4] text-[#1a4a2e]"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {g === "male" ? "👨 Male" : "👩 Female"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Age */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Umar (years)
                    </label>
                    <input
                      type="number"
                      name="age"
                      placeholder="25"
                      min="10"
                      max="100"
                      value={form.age}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                    />
                  </div>

                  {/* Height + Weight */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Lambai (cm)
                      </label>
                      <input
                        type="number"
                        name="height"
                        placeholder="165"
                        value={form.height}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Wajan (kg)
                      </label>
                      <input
                        type="number"
                        name="weight"
                        placeholder="60"
                        value={form.weight}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 2 — Goal ────────────────────────── */}
            {step === 2 && (
              <div>
                <h2 className="text-3xl font-black text-gray-900">Aapka Lakshya</h2>
                <p className="mt-1 text-gray-500 text-sm">Activity aur goal batao</p>

                <div className="mt-6 space-y-5">
                  {/* Activity */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Activity Level
                    </label>
                    <div className="space-y-2">
                      {ACTIVITY_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelect("activityLevel", opt.value)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 text-sm transition-all ${
                            form.activityLevel === opt.value
                              ? "border-[#4ade80] bg-[#f0fdf4]"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <span className="font-semibold text-gray-800">{opt.label}</span>
                          <span className="text-gray-400 text-xs">{opt.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Goal */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Goal</label>
                    <div className="grid grid-cols-2 gap-3">
                      {GOAL_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelect("goal", opt.value)}
                          className={`py-3 px-3 rounded-xl border-2 text-sm font-semibold transition-all text-left ${
                            form.goal === opt.value
                              ? "border-[#4ade80] bg-[#f0fdf4] text-[#1a4a2e]"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          <span className="text-lg block mb-1">{opt.emoji}</span>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

    
            <div className={`mt-8 flex gap-3 ${step > 0 ? "justify-between" : "justify-end"}`}>
              {step > 0 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 px-5 py-3.5 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:border-gray-300 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              )}

              {step < 2 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canProceed()}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4a2e] font-bold rounded-xl text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Aage Badho
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canProceed() || isLoading}
                  className="flex-1 py-3.5 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4a2e] font-bold rounded-xl text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Account ban raha hai..." : "Account Banao 🎉"}
                </button>
              )}
            </div>

         
            <p className="mt-5 text-center text-sm text-gray-500">
              Already?{" "}
              <Link
                to="/login"
                className="text-[#2d6a4f] font-semibold hover:text-[#4ade80] transition-colors"
              >
                Sign In
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}