import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, Leaf } from "lucide-react";
import useAuthStore from "../store/authStore";

export default function Login() {
  const navigate  = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();

  const [form, setForm]             = useState({ email: "", password: "" });
  const [showPassword, setShowPass] = useState(false);

  const handleChange = (e) => {
    clearError();
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(form);
    if (result.success) navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">

  
      <div
        className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #1a4a2e 0%, #2d6a4f 40%, #3a8a5f 100%)",
        }}
      >
       
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200')`,
            backgroundSize:  "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a4a2e] via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#4ade80] rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-[#1a4a2e]" strokeWidth={2.5} />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              Aahar
            </span>
          </div>

          {/* Headline */}
          <div className="mt-16">
            <h1 className="text-5xl font-black text-white leading-tight">
              Apna poshan,
              <br />
              <span className="text-[#4ade80]">apni zindagi.</span>
            </h1>
            <p className="mt-5 text-white/70 text-lg leading-relaxed max-w-sm">
              Indian foods ke saath apni daily nutrition track karo — katori, roti, dal sab kuch.
            </p>
          </div>
        </div>

        {/* Bottom trust badge */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex -space-x-2">
            {["🧑🏽", "👩🏻", "🧑🏿"].map((emoji, i) => (
              <div
                key={i}
                className="w-9 h-9 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-sm"
              >
                {emoji}
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm">
            Hazaron Indians ka vishwas
          </p>
        </div>
      </div>

      {/* ── Right Panel ────────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-between bg-white px-8 py-10 sm:px-14">

        {/* Mobile logo */}
        <div className="flex items-center gap-2 lg:hidden mb-8">
          <div className="w-9 h-9 bg-[#4ade80] rounded-xl flex items-center justify-center">
            <Leaf className="w-5 h-5 text-[#1a4a2e]" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-[#1a4a2e] text-lg">Aahar</span>
        </div>

        <div className="flex-1 flex items-center">
          <div className="w-full max-w-md mx-auto">

            {/* Heading */}
            <h2 className="text-3xl font-black text-gray-900">
              Welcome Back
            </h2>
            <p className="mt-2 text-gray-500 text-sm">
              Log in karke aaj ka meal track karo.
            </p>

            {/* Error */}
            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {/* Email */}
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
                    required
                    className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    required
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

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4a2e] font-bold rounded-xl transition-all duration-200 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? "Logging in..." : "Sign In"}
              </button>

            </form>

            {/* Register link */}
            <p className="mt-6 text-center text-sm text-gray-500">
              Account nahi hai?{" "}
              <Link
                to="/register"
                className="text-[#2d6a4f] font-semibold hover:text-[#4ade80] transition-colors"
              >
                Create an account for free
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
          <div className="flex gap-4 text-xs text-gray-400">
            <span className="hover:text-gray-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-600 cursor-pointer">Terms of Service</span>
          </div>
          <span className="text-xs text-gray-400">© 2026 Aahar</span>
        </div>
      </div>

    </div>
  );
}