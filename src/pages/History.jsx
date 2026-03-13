// src/pages/History.jsx
import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from "recharts";
import Layout from "../components/Layout";
import useRecordStore from "../store/recordStore";
import useAuthStore from "../store/authStore";

const TABS = [
  { key: "dietScore", label: "Diet Score",  color: "#4ade80" },
  { key: "calories",  label: "Calories",    color: "#60a5fa" },
  { key: "protein",   label: "Protein",     color: "#f472b6" },
  { key: "water",     label: "Paani",       color: "#38bdf8" },
];

// Custom tooltip for chart
const CustomTooltip = ({ active, payload, label, activeTab }) => {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value;
  const unit =
    activeTab === "dietScore" ? "/100" :
    activeTab === "calories"  ? " kcal" :
    activeTab === "protein"   ? "g" :
    activeTab === "water"     ? " glasses" : "";

  return (
    <div className="bg-white border border-gray-100 shadow-lg rounded-xl px-4 py-3">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className="text-sm font-black text-gray-800">
        {val ?? 0}{unit}
      </p>
      {payload[0]?.payload?.noData && (
        <p className="text-xs text-gray-400 mt-1">Log nahi kiya</p>
      )}
    </div>
  );
};

export default function History() {
  const { fetchHistory, history, isLoading } = useRecordStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("dietScore");

  useEffect(() => {
    fetchHistory(7);
  }, []);

  // Format data for chart
  const chartData = history.map((rec) => ({
    date:      new Date(rec.date).toLocaleDateString("en-IN", {
                 weekday: "short", day: "numeric",
                 timeZone: "Asia/Kolkata"
               }),
    dietScore: rec.noData ? 0 : rec.dietScore,
    calories:  rec.noData ? 0 : rec.calories,
    protein:   rec.noData ? 0 : rec.protein,
    water:     rec.noData ? 0 : rec.waterIntake,
    noData:    rec.noData,
  }));

  // Weekly averages
  const logged    = history.filter((r) => !r.noData);
  const avgScore  = logged.length ? Math.round(logged.reduce((s, r) => s + r.dietScore, 0) / logged.length) : 0;
  const avgCals   = logged.length ? Math.round(logged.reduce((s, r) => s + r.calories,  0) / logged.length) : 0;
  const avgProt   = logged.length ? Math.round(logged.reduce((s, r) => s + r.protein,   0) / logged.length) : 0;
  const daysLogged = logged.length;

  const activeColor = TABS.find((t) => t.key === activeTab)?.color || "#4ade80";
  const activeKey   =
    activeTab === "water" ? "water" : activeTab;

  return (
    <Layout>
      {/* ── Header ────────────────────────────────── */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">History</h1>
        <p className="text-sm text-gray-400 mt-0.5">Last 7 din ka progress</p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-[#4ade80] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* ── Summary Cards ──────────────────────── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Days Logged",   value: `${daysLogged}/7`,  color: "text-[#1a4a2e]" },
              { label: "Avg Score",     value: `${avgScore}/100`,  color: "text-[#4ade80]" },
              { label: "Avg Calories",  value: `${avgCals} kcal`,  color: "text-blue-500"  },
              { label: "Avg Protein",   value: `${avgProt}g`,      color: "text-pink-500"  },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-gray-100 p-4 text-center">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className={`text-xl font-black ${color}`}>{value}</p>
              </div>
            ))}
          </div>

          {/* ── Chart Card ─────────────────────────── */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">

            {/* Tab selector */}
            <div className="flex gap-2 mb-5 flex-wrap">
              {TABS.map(({ key, label, color }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === key
                      ? "text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                  style={activeTab === key ? { backgroundColor: color } : {}}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Bar Chart */}
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />
                <Tooltip content={<CustomTooltip activeTab={activeTab} />} />
                <Bar
                  dataKey={activeKey}
                  fill={activeColor}
                  radius={[6, 6, 0, 0]}
                  opacity={0.9}
                />
              </BarChart>
            </ResponsiveContainer>

          </div>

          {/* ── All Metrics Line Chart ──────────────── */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4">
            <h3 className="font-bold text-gray-800 text-sm mb-4">
              Protein vs Calories Trend
            </h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="cal"
                  orientation="left"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  width={35}
                />
                <YAxis
                  yAxisId="prot"
                  orientation="right"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  width={30}
                />
                <Tooltip />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px" }}
                />
                <Line
                  yAxisId="cal"
                  type="monotone"
                  dataKey="calories"
                  stroke="#60a5fa"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#60a5fa" }}
                  activeDot={{ r: 5 }}
                  name="Calories"
                />
                <Line
                  yAxisId="prot"
                  type="monotone"
                  dataKey="protein"
                  stroke="#f472b6"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#f472b6" }}
                  activeDot={{ r: 5 }}
                  name="Protein (g)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* ── Daily breakdown list ────────────────── */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 mt-4">
            <h3 className="font-bold text-gray-800 text-sm mb-3">Daily Breakdown</h3>
            <div className="space-y-2">
              {[...history].reverse().map((rec, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between py-2.5 px-3 rounded-xl ${
                    rec.noData ? "bg-gray-50 opacity-60" : "bg-[#f0fdf4]"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {new Date(rec.date).toLocaleDateString("en-IN", {
                        weekday: "long", day: "numeric", month: "short",
                        timeZone: "Asia/Kolkata",
                      })}
                    </p>
                    {rec.noData ? (
                      <p className="text-xs text-gray-400">Log nahi kiya</p>
                    ) : (
                      <p className="text-xs text-gray-500">
                        {rec.calories} kcal · {rec.protein}g protein
                      </p>
                    )}
                  </div>
                  {!rec.noData && (
                    <div
                      className="text-sm font-black px-3 py-1 rounded-xl"
                      style={{
                        backgroundColor:
                          rec.dietScore >= 80 ? "#f0fdf4" :
                          rec.dietScore >= 50 ? "#fefce8" : "#fef2f2",
                        color:
                          rec.dietScore >= 80 ? "#1a4a2e" :
                          rec.dietScore >= 50 ? "#854d0e" : "#991b1b",
                      }}
                    >
                      {rec.dietScore}/100
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}