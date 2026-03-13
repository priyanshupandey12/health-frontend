// src/pages/HomePage.jsx
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Leaf, ArrowRight, Star, Zap, Shield, TrendingUp } from "lucide-react";

// ── Floating food images ──────────────────────────────────────
const FOOD_IMAGES = [
  { src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80", alt: "Healthy Bowl",   style: "top-[8%]  left-[5%]  w-28 h-28 rotate-[-8deg]" },
  { src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80", alt: "Salad",        style: "top-[20%] right-[4%] w-32 h-32 rotate-[6deg]"  },
  { src: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&q=80", alt: "Fruits",       style: "top-[55%] left-[3%]  w-24 h-24 rotate-[10deg]" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80", alt: "Food Plate",   style: "top-[70%] right-[5%] w-28 h-28 rotate-[-5deg]" },
  { src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=300&q=80", alt: "Dal Rice",     style: "top-[38%] left-[2%]  w-20 h-20 rotate-[4deg]"  },
  { src: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=80", alt: "Curry",        style: "top-[42%] right-[3%] w-24 h-24 rotate-[-10deg]"},
];

const NUTRIENTS = [
  { name: "Protein",   pct: 82, color: "#60a5fa", unit: "72g"   },
  { name: "Iron",      pct: 68, color: "#f87171", unit: "14mg"  },
  { name: "Calcium",   pct: 75, color: "#fbbf24", unit: "750mg" },
  { name: "Vitamin C", pct: 91, color: "#4ade80", unit: "65mg"  },
  { name: "Fiber",     pct: 60, color: "#a78bfa", unit: "18g"   },
  { name: "Calories",  pct: 88, color: "#fb923c", unit: "1840"  },
];



const STEPS = [
  { num: "01", icon: "👤", title: "Build Your Profile",    desc: "Enter age, weight, height and goal. Get instant personalised calorie & nutrition targets using ICMR-NIN 2020 standards." },
  { num: "02", icon: "🍱", title: "Log in Katori & Roti", desc: "Search 542+ Indian foods. Log in katori, bowl, glass or piece — not grams. Our AI understands dal, chawal, sabzi." },
  { num: "03", icon: "📊", title: "Track & Get Insights",  desc: "See your daily diet score, macros, and micronutrients. Get your AI weekly report every Sunday." },
];

const TESTIMONIALS = [
  { name: "Priya Sharma",  city: "Delhi",     avatar: "PS", color: "from-green-400 to-emerald-600",  text: "Finally an app that understands katori and roti! My iron levels have improved since I started." },
  { name: "Rahul Verma",   city: "Mumbai",    avatar: "RV", color: "from-blue-400 to-cyan-600",      text: "The AI weekly report suggested rajma and spinach for protein. Practical Indian food tips!" },
  { name: "Ananya Iyer",   city: "Bangalore", avatar: "AI", color: "from-purple-400 to-violet-600",  text: "Tracks calcium, vitamin D, zinc — everything my doctor asks about. No other app does this." },
];

// ── Animated nutrient ring ────────────────────────────────────
function NutrientRing({ name, pct, color, unit, delay }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const r = 28, circ = 2 * Math.PI * r;
  const dash = animated ? circ * (1 - pct / 100) : circ;

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 group cursor-default">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r={r} fill="none" stroke="#ffffff10" strokeWidth="5" />
          <circle
            cx="32" cy="32" r={r} fill="none"
            stroke={color} strokeWidth="5"
            strokeDasharray={circ}
            strokeDashoffset={dash}
            strokeLinecap="round"
            style={{ transition: `stroke-dashoffset 1.2s ease ${delay}ms` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-black text-white">{pct}%</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs font-bold text-white/80">{name}</p>
        <p className="text-[10px] font-semibold" style={{ color }}>{unit}</p>
      </div>
    </div>
  );
}

// ── Floating food card ────────────────────────────────────────
function FloatingFood({ src, alt, style, delay }) {
  return (
    <div
      className={`absolute ${style} rounded-2xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10 hidden lg:block`}
      style={{ animation: `floatY 4s ease-in-out infinite`, animationDelay: `${delay}ms` }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
    </div>
  );
}

// ── Counter animation ─────────────────────────────────────────
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          let start = 0;
          const step = target / 40;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 40);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#050a05] text-white overflow-x-hidden">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        * { font-family: 'DM Sans', sans-serif; }
        h1, h2, h3, .display { font-family: 'Syne', sans-serif; }

        @keyframes floatY {
          0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
          50%       { transform: translateY(-12px) rotate(var(--r, 0deg)); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(1);    opacity: 0.4; }
          100% { transform: scale(1.6);  opacity: 0;   }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .animate-fadeUp { animation: fadeUp 0.8s ease forwards; }
        .animate-slideIn { animation: slideIn 0.6s ease forwards; }
        .marquee-track { animation: marquee 20s linear infinite; }
        .glass {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .glow-green { box-shadow: 0 0 40px rgba(74, 222, 128, 0.25); }
        .text-gradient {
          background: linear-gradient(135deg, #4ade80 0%, #22c55e 50%, #86efac 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      {/* ── Navbar ─────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#4ade80] rounded-xl flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#050a05]" strokeWidth={2.5} />
            </div>
            <span className="font-black text-lg text-white" style={{ fontFamily: "Syne" }}>Aahar</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-white/60 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link
              to="/register"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#4ade80] hover:bg-[#22c55e] text-[#050a05] text-sm font-bold rounded-xl transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">

        {/* Deep background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(74,222,128,0.12)_0%,transparent_60%)]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#4ade80]/5 rounded-full blur-3xl" />

          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "linear-gradient(#4ade80 1px, transparent 1px), linear-gradient(90deg, #4ade80 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        {/* Floating food images */}
        {FOOD_IMAGES.map((f, i) => (
          <FloatingFood key={i} {...f} delay={i * 300} />
        ))}

        {/* Hero content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 glass rounded-full text-xs font-semibold text-[#4ade80] mb-8 animate-fadeUp"
            style={{ animationDelay: "0ms" }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]" />
            </span>
            India's First AI-Powered Nutrition Tracker
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight mb-6 animate-fadeUp"
            style={{ animationDelay: "100ms", fontFamily: "Syne" }}>
            Eat smart.
            <br />
            <span className="text-gradient">Live better.</span>
          </h1>

          <p className="text-lg text-white/50 max-w-xl mx-auto mb-10 leading-relaxed animate-fadeUp"
            style={{ animationDelay: "200ms" }}>
            Track dal, roti, chawal in katori — not grams. Powered by IFCT 2017 data
            with 542+ Indian foods and weekly AI nutrition analysis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeUp"
            style={{ animationDelay: "300ms" }}>
            <Link
              to="/register"
              className="group flex items-center gap-3 px-8 py-4 bg-[#4ade80] hover:bg-[#22c55e] text-[#050a05] font-black rounded-2xl text-base transition-all glow-green hover:scale-105"
            >
              Start for Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 glass hover:bg-white/8 text-white font-semibold rounded-2xl text-base transition-all"
            >
              Sign In
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-16 flex items-center justify-center gap-10 animate-fadeUp"
            style={{ animationDelay: "400ms" }}>
            {[
              { val: 542,  suffix: "+", label: "Indian Foods" },
              { val: 20,   suffix: "+", label: "Nutrients Tracked" },
              { val: 100,  suffix: "%", label: "Free Forever" },
            ].map(({ val, suffix, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl font-black text-[#4ade80]" style={{ fontFamily: "Syne" }}>
                  <Counter target={val} suffix={suffix} />
                </p>
                <p className="text-xs text-white/40 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#4ade80]/40" />
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* ── Marquee strip ────────────────────────── */}
      <section className="py-5 border-y border-white/5 overflow-hidden bg-[#4ade80]/5">
        <div className="flex whitespace-nowrap marquee-track">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="text-xs font-semibold text-[#4ade80]/60 uppercase tracking-widest mx-8">
              ✦ Dal Makhani &nbsp;&nbsp; ✦ Palak Paneer &nbsp;&nbsp; ✦ Rajma Chawal &nbsp;&nbsp; ✦ Poha &nbsp;&nbsp; ✦ Idli Sambhar &nbsp;&nbsp; ✦ Biryani &nbsp;&nbsp; ✦ Chole Bhature &nbsp;&nbsp; ✦ Khichdi
            </span>
          ))}
        </div>
      </section>

      {/* ── Nutrition Dashboard Preview ───────────── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — text */}
            <div>
              <p className="text-xs font-bold text-[#4ade80] uppercase tracking-widest mb-4">Nutrition Intelligence</p>
              <h2 className="text-5xl font-black leading-tight mb-6" style={{ fontFamily: "Syne" }}>
                See every
                <br />
                <span className="text-gradient">nutrient you eat.</span>
              </h2>
              <p className="text-white/50 leading-relaxed mb-8">
                Most apps only show calories. Aahar tracks 20+ nutrients —
                iron, calcium, zinc, vitamin D, B12 and more. Benchmarked
                against ICMR-NIN 2020 Indian RDA values.
              </p>
              <div className="space-y-3">
                {["Iron deficiency is the #1 nutritional problem in India", "Calcium intake in Indian women is 50% below RDA", "Vitamin D deficiency affects 70% of Indians"].map((fact) => (
                  <div key={fact} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#4ade80]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                    </div>
                    <p className="text-sm text-white/60">{fact}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — nutrient rings */}
            <div className="glass rounded-3xl p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="font-black text-white text-lg" style={{ fontFamily: "Syne" }}>Today's Nutrition</p>
                  <p className="text-white/40 text-xs mt-0.5">Wednesday, 12 March</p>
                </div>
                <div className="glass px-3 py-1.5 rounded-xl">
                  <p className="text-[#4ade80] font-black text-lg">78<span className="text-xs text-white/40 font-normal">/100</span></p>
                </div>
              </div>

              {/* Rings grid */}
              <div className="grid grid-cols-3 gap-6 mb-6">
                {NUTRIENTS.map((n, i) => (
                  <NutrientRing key={n.name} {...n} delay={i * 150} />
                ))}
              </div>

              {/* Food log preview */}
              <div className="space-y-2 pt-4 border-t border-white/5">
                {[
                  { emoji: "🍳", label: "Breakfast",  val: "Dal + 2 Roti",    kcal: 420 },
                  { emoji: "🍱", label: "Lunch",      val: "Rice + Rajma",    kcal: 610 },
                  { emoji: "🥛", label: "Snack",      val: "Dahi + Fruit",    kcal: 180 },
                ].map(({ emoji, label, val, kcal }) => (
                  <div key={label} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{emoji}</span>
                      <div>
                        <p className="text-xs text-white/40">{label}</p>
                        <p className="text-sm font-semibold text-white">{val}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[#4ade80] font-bold">{kcal} kcal</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Food Showcase — Magazine Layout ──────── */}
      <section className="py-24 px-6 bg-[#030803] overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-stretch">

            {/* Big hero food card */}
            <div className="relative lg:w-[45%] rounded-3xl overflow-hidden min-h-[420px] group">
              <img
                src="https://plus.unsplash.com/premium_photo-1702286619569-e69728b392dc?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="spinach"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
           
            </div>

            {/* Right column — 2 stacked + measurements */}
            <div className="flex-1 flex flex-col gap-5">

              {/* Two food cards side by side */}
              <div className="grid grid-cols-2 gap-5">
                {[
                  { name: "Green Peas",   img: "https://images.unsplash.com/photo-1590685006710-2b478c69b26b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
                  { name: "Cabbage",   img: "https://images.unsplash.com/photo-1581592705138-6f4c1a493cec?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
                ].map(({ name, cal, macro, img }) => (
                  <div key={name} className="relative rounded-2xl overflow-hidden aspect-square group">
                    <img src={img} alt={name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 p-4">
                      <p className="text-white font-black text-sm" style={{ fontFamily: "Syne" }}>{name}</p>
                      <p className="text-[#4ade80] text-xs font-semibold">{cal}</p>
                      <p className="text-white/40 text-[10px]">{macro}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Measurement units — redesigned as pill tags */}
              <div className="glass rounded-2xl p-5 flex-1 flex flex-col justify-center">
                <p className="text-white/40 text-xs uppercase tracking-widest mb-4 font-semibold">
                  Log in Indian units — not grams
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { unit: "Katori",      ml: "150ml",  emoji: "🥣", color: "border-blue-500/30   text-blue-400"   },
                    { unit: "Bowl",        ml: "300ml",  emoji: "🍲", color: "border-purple-500/30 text-purple-400" },
                    { unit: "Glass",       ml: "250ml",  emoji: "🥛", color: "border-cyan-500/30   text-cyan-400"   },
                    { unit: "Roti/Piece",  ml: "35g",    emoji: "🫓", color: "border-orange-500/30 text-orange-400" },
                    { unit: "Mutthi",      ml: "30g",    emoji: "✊", color: "border-pink-500/30   text-pink-400"   },
                    { unit: "Grams",       ml: "exact",  emoji: "⚖️", color: "border-green-500/30  text-[#4ade80]"  },
                  ].map(({ unit, ml, emoji, color }) => (
                    <div key={unit} className={`border rounded-xl p-2.5 text-center ${color}`}>
                      <span className="text-lg block mb-1">{emoji}</span>
                      <p className="text-xs font-bold">{unit}</p>
                      <p className="text-[10px] text-white/30 mt-0.5">{ml}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works — Timeline ───────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left text */}
            <div>
              <p className="text-xs font-bold text-[#4ade80] uppercase tracking-widest mb-4">How It Works</p>
              <h2 className="text-5xl font-black leading-tight mb-4" style={{ fontFamily: "Syne" }}>
                From signup
                <br />
                <span className="text-gradient">to insights</span>
                <br />in minutes.
              </h2>
              <p className="text-white/40 text-sm leading-relaxed">
                No complicated setup. No calorie counting from scratch.
                Just tell us about yourself and start logging your Indian meals.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#4ade80] hover:bg-[#22c55e] text-[#050a05] font-black rounded-xl text-sm transition-all"
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right — vertical timeline */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-6 bottom-6 w-px bg-gradient-to-b from-[#4ade80]/60 via-[#4ade80]/20 to-transparent" />

              <div className="space-y-8">
                {STEPS.map(({ num, icon, title, desc }, i) => (
                  <div key={num} className="flex gap-6 group">
                    {/* Circle node */}
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-[#4ade80]/10 border border-[#4ade80]/30 flex items-center justify-center group-hover:bg-[#4ade80]/20 transition-all z-10 relative">
                        <span className="text-xl">{icon}</span>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="glass rounded-2xl p-5 flex-1 group-hover:border-[#4ade80]/20 transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#4ade80] text-xs font-black">{num}</span>
                        <h3 className="font-black text-white text-base" style={{ fontFamily: "Syne" }}>{title}</h3>
                      </div>
                      <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials — Editorial ──────────────── */}
      <section className="py-24 px-6 bg-[#030803]">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold text-[#4ade80] uppercase tracking-widest mb-4">Testimonials</p>

          {/* Featured testimonial — large */}
          <div className="glass rounded-3xl p-8 lg:p-12 mb-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 text-[180px] font-black text-white/[0.02] leading-none select-none" style={{ fontFamily: "Syne" }}>"</div>
            <div className="relative z-10 grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <p className="text-2xl lg:text-3xl font-semibold text-white/80 leading-relaxed mb-6">
                  "Finally an app that understands <span className="text-[#4ade80] font-black">katori and roti</span>. My iron levels have improved significantly since I started tracking with Aahar."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-sm font-black text-white">PS</div>
                  <div>
                    <p className="font-bold text-white">Priya Sharma</p>
                    <p className="text-white/40 text-sm">Delhi · Using Aahar for 3 months</p>
                  </div>
                  <div className="flex gap-1 ml-auto">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-[#fbbf24] text-[#fbbf24]" />)}
                  </div>
                </div>
              </div>
              {/* Stats card */}
              <div className="bg-[#4ade80]/10 border border-[#4ade80]/20 rounded-2xl p-6 text-center">
                <p className="text-[#4ade80] text-xs uppercase tracking-widest mb-3">Iron Progress</p>
                <div className="relative w-24 h-24 mx-auto mb-3">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                    <circle cx="48" cy="48" r="40" fill="none" stroke="#ffffff10" strokeWidth="8" />
                    <circle cx="48" cy="48" r="40" fill="none" stroke="#4ade80" strokeWidth="8" strokeDasharray="251" strokeDashoffset="50" strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black text-[#4ade80]">80%</span>
                  </div>
                </div>
                <p className="text-white/60 text-xs">RDA completion after 3 months</p>
              </div>
            </div>
          </div>

          {/* Two smaller testimonials */}
          <div className="grid md:grid-cols-2 gap-5">
            {TESTIMONIALS.slice(1).map(({ name, city, avatar, color, text }) => (
              <div key={name} className="glass rounded-2xl p-6 hover:border-white/10 transition-all flex gap-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-sm font-black text-white flex-shrink-0`}>
                  {avatar}
                </div>
                <div>
                  <p className="text-white/70 text-sm leading-relaxed mb-3">"{text}"</p>
                  <p className="text-sm font-bold text-white">{name} <span className="text-white/30 font-normal">· {city}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-[#4ade80] rounded-lg flex items-center justify-center">
              <Leaf className="w-4 h-4 text-[#050a05]" strokeWidth={2.5} />
            </div>
            <span className="font-black text-white" style={{ fontFamily: "Syne" }}>Aahar</span>
          </div>
          <p className="text-sm text-white/30">
            © 2026 Aahar · IFCT 2017 · ICMR-NIN 2020
          </p>
          <div className="flex gap-5 text-sm text-white/30">
            <span className="hover:text-white/60 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white/60 cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}