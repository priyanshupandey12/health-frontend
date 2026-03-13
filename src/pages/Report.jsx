// src/pages/Report.jsx
import { useEffect } from "react";
import { Sparkles, RefreshCw, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import Layout from "../components/Layout";
import useReportStore from "../store/reportStore";
import useRecordStore from "../store/recordStore";

export default function Report() {
  const { report, status, isLoading, isPolling, remainingToday, error, fetchReport, generateReport } =
    useReportStore();
  const { history, fetchHistory } = useRecordStore();

  useEffect(() => {
    fetchReport();
    fetchHistory(7);
  }, []);

  const daysLogged = history.filter((r) => !r.noData).length;
  const canGenerate = daysLogged >= 7;

  const handleGenerate = async () => {
    await generateReport();
  };

  // ── Score color ─────────────────────────────────────────────
  const scoreColor = (score) =>
    score >= 80 ? "#4ade80" :
    score >= 50 ? "#fbbf24" : "#f87171";

  return (
    <Layout>
      {/* ── Header ────────────────────────────────── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Weekly Report</h1>
          <p className="text-sm text-gray-400 mt-0.5">AI-powered nutrition analysis</p>
        </div>
        {report && status === "completed" && (
          <button
            onClick={handleGenerate}
            disabled={isLoading || remainingToday <= 0}
            className="flex items-center gap-2 px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:border-gray-300 disabled:opacity-40 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        )}
      </div>

      {/* ── Days logged check ──────────────────────── */}
      {!canGenerate && status === null && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-800 text-sm">
                {daysLogged}/7 din logged hain
              </p>
              <p className="text-amber-700 text-xs mt-1">
                Report ke liye poore 7 din ka data chahiye.
                Roz meal log karo aur hafte ke end mein report generate karo.
              </p>
              {/* Progress bar */}
              <div className="mt-3 h-2 bg-amber-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all"
                  style={{ width: `${(daysLogged / 7) * 100}%` }}
                />
              </div>
              <p className="text-xs text-amber-600 mt-1">{7 - daysLogged} din aur baaki</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Generate button — no report yet ──────── */}
      {status === null && canGenerate && (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
          <div className="w-16 h-16 bg-[#f0fdf4] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-[#4ade80]" />
          </div>
          <h2 className="text-xl font-black text-gray-900 mb-2">
            AI Report Generate Karo
          </h2>
          <p className="text-sm text-gray-400 mb-6 max-w-xs mx-auto">
            Is hafte ki diet ka AI analysis — kya achha kiya, kya improve karo, aur Indian food suggestions.
          </p>
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="px-8 py-3.5 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4a2e] font-bold rounded-xl text-sm transition-all disabled:opacity-50 mx-auto"
          >
            {isLoading ? "Shuru ho rahi hai..." : "🤖 Report Generate Karo"}
          </button>
          <p className="text-xs text-gray-400 mt-3">
            Aaj {2 - remainingToday}/2 attempts use hue
          </p>
        </div>
      )}

      {/* ── Pending / Generating ─────────────────── */}
      {(status === "pending" || isPolling) && (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
          <div className="w-16 h-16 bg-[#f0fdf4] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-[#4ade80] animate-pulse" />
          </div>
          <h2 className="text-xl font-black text-gray-900 mb-2">
            Report Ban Rahi Hai...
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            AI aapki week analyse kar raha hai. 10-15 seconds mein ready hogi.
          </p>
          <div className="flex justify-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-[#4ade80] animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Failed ───────────────────────────────── */}
      {status === "failed" && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <div>
              <p className="font-bold text-red-800 text-sm">Report generate nahi hui</p>
              <p className="text-red-600 text-xs mt-1">
                AI service mein kuch problem aayi. Dobara try karo.
              </p>
              <button
                onClick={handleGenerate}
                disabled={isLoading || remainingToday <= 0}
                className="mt-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl text-xs transition-all disabled:opacity-40"
              >
                Dobara Try Karo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Rate limit warning ────────────────────── */}
      {remainingToday <= 0 && status !== "completed" && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-4">
          <p className="text-sm text-gray-600 font-semibold">
            ⏳ Aaj 2 baar generate ho chuka hai. Kal dobara try karo.
          </p>
        </div>
      )}

      {/* ── Completed Report ──────────────────────── */}
      {status === "completed" && report && (
        <div className="space-y-4">

          {/* Weekly score */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Is Hafte ka Score</p>
                <p
                  className="text-4xl font-black"
                  style={{ color: scoreColor(report.weeklyDietScore) }}
                >
                  {report.weeklyDietScore}
                  <span className="text-lg text-gray-400 font-normal">/100</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {report.weekStartDate} — {report.weekEndDate}
                  {" "}· {report.daysLogged}/7 din logged
                </p>
              </div>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: `${scoreColor(report.weeklyDietScore)}20` }}>
                <Sparkles className="w-8 h-8" style={{ color: scoreColor(report.weeklyDietScore) }} />
              </div>
            </div>

            {/* Weekly averages */}
            {report.averages && (
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-3">
                {[
                  { label: "Avg Calories", value: report.averages.calories, unit: "kcal" },
                  { label: "Avg Protein",  value: report.averages.protein,  unit: "g"    },
                  { label: "Avg Iron",     value: report.averages.iron,     unit: "mg"   },
                ].map(({ label, value, unit }) => (
                  <div key={label} className="text-center bg-gray-50 rounded-xl p-2.5">
                    <p className="text-[10px] text-gray-400">{label}</p>
                    <p className="text-sm font-black text-gray-800 mt-0.5">
                      {value}<span className="text-xs font-normal text-gray-400"> {unit}</span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Summary */}
          {report.insights?.summary && (
            <div className="bg-[#f0fdf4] border border-[#4ade80]/30 rounded-2xl p-5">
              <p className="text-xs font-bold text-[#1a4a2e] mb-2 uppercase tracking-wide">
                Is Hafte ka Summary
              </p>
              <p className="text-sm text-[#1a4a2e] leading-relaxed">
                {report.insights.summary}
              </p>
            </div>
          )}

          {/* Positives */}
          {report.insights?.positives?.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-[#4ade80]" />
                <h3 className="font-bold text-gray-800 text-sm">Kya Achha Kiya 🎉</h3>
              </div>
              <div className="space-y-2.5">
                {report.insights.positives.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="text-[#4ade80] font-bold text-sm mt-0.5">✓</span>
                    <p className="text-sm text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warnings */}
          {report.insights?.warnings?.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-gray-800 text-sm">Improve Karo ⚠️</h3>
              </div>
              <div className="space-y-2.5">
                {report.insights.warnings.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="text-amber-400 font-bold text-sm mt-0.5">!</span>
                    <p className="text-sm text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {report.insights?.suggestions?.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-800 text-sm mb-3">
                🥗 Indian Food Suggestions
              </h3>
              <div className="space-y-2.5">
                {report.insights.suggestions.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl"
                  >
                    <span className="text-lg">
                      {i === 0 ? "🫘" : i === 1 ? "🥬" : i === 2 ? "🥛" : "🌾"}
                    </span>
                    <p className="text-sm text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Motivation */}
          {report.insights?.motivation && (
            <div
              className="rounded-2xl p-5 text-center"
              style={{
                background: "linear-gradient(135deg, #1a4a2e 0%, #2d6a4f 100%)",
              }}
            >
              <p className="text-2xl mb-2">💪</p>
              <p className="text-white font-semibold text-sm leading-relaxed">
                {report.insights.motivation}
              </p>
            </div>
          )}

          <p className="text-center text-xs text-gray-400">
            Generated: {new Date(report.generatedAt).toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata", day: "numeric", month: "short",
              hour: "2-digit", minute: "2-digit"
            })}
          </p>
        </div>
      )}
    </Layout>
  );
}