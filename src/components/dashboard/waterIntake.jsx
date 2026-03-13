// src/components/dashboard/WaterTracker.jsx
import { Droplets } from "lucide-react";
import useRecordStore from "../../store/recordStore";

export default function WaterTracker() {
  const { waterIntake, waterTarget, updateWater } = useRecordStore();

  const handleGlassClick = async (index) => {
    // WHY: click kiya hua glass = new intake value
    // agar already filled hai aur same click → ek kam karo
    const newVal = index + 1 === waterIntake ? index : index + 1;
    await updateWater(newVal);
  };

  const percent = waterTarget ? Math.round((waterIntake / waterTarget) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5 text-blue-400" />
          <h3 className="font-bold text-gray-800 text-sm">Paani</h3>
        </div>
        <span className="text-xs font-semibold text-blue-500">
          {waterIntake}/{waterTarget} glasses
        </span>
      </div>

      {/* Glass icons grid */}
      <div className="flex flex-wrap gap-2 mb-3">
        {Array.from({ length: waterTarget || 8 }).map((_, i) => (
          <button
            key={i}
            onClick={() => handleGlassClick(i)}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all text-base ${
              i < waterIntake
                ? "bg-blue-100 text-blue-500"
                : "bg-gray-100 text-gray-300 hover:bg-blue-50 hover:text-blue-300"
            }`}
          >
            🥛
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-400 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1 text-right">{percent}% complete</p>
    </div>
  );
}