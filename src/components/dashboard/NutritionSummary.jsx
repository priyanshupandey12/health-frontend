// src/components/dashboard/NutritionSummary.jsx
import ProgressBar from "../ui/ProgressBar";
import useRecordStore from "../../store/recordStore";

const MACRO_COLORS = {
  calories: "#4ade80",
  protein:  "#60a5fa",
  carbs:    "#fbbf24",
  fats:     "#f87171",
  fiber:    "#a78bfa",
};

export default function NutritionSummary() {
  const { totals, rda, rdaCompletion, dietScore } = useRecordStore();

  if (!totals || !rda) return null;

  // Diet score color
  const scoreColor =
    dietScore >= 80 ? "#4ade80" :
    dietScore >= 50 ? "#fbbf24" : "#f87171";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">

      {/* Diet Score */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-gray-800 text-sm">Aaj ka Score</h3>
          <p className="text-xs text-gray-400 mt-0.5">Daily nutrition progress</p>
        </div>
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center font-black text-xl"
          style={{
            background: `conic-gradient(${scoreColor} ${dietScore * 3.6}deg, #f3f4f6 0deg)`,
          }}
        >
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-sm font-black" style={{ color: scoreColor }}>
              {dietScore}
            </span>
          </div>
        </div>
      </div>

      {/* Macro bars */}
      <div className="space-y-3.5">
        {Object.entries(MACRO_COLORS).map(([key, color]) => (
          <ProgressBar
            key={key}
            label={key.charAt(0).toUpperCase() + key.slice(1)}
            current={totals[key] || 0}
            target={rda[key] || 0}
            unit={key === "calories" ? " kcal" : "g"}
            color={color}
          />
        ))}
      </div>

      {/* Key minerals */}
      <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
        {[
          { key: "iron",    label: "Iron",    unit: "mg" },
          { key: "calcium", label: "Calcium", unit: "mg" },
        ].map(({ key, label, unit }) => (
          <div key={key} className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-400 mb-1">{label}</p>
            <p className="text-sm font-bold text-gray-800">
              {totals[key] || 0}
              <span className="text-xs text-gray-400 font-normal"> /{rda[key]}{unit}</span>
            </p>
            <div className="mt-1.5 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#4ade80] rounded-full"
                style={{ width: `${rdaCompletion?.[key] || 0}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}