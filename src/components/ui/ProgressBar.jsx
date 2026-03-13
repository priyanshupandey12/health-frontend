// src/components/ui/ProgressBar.jsx
export default function ProgressBar({ label, current, target, unit, color = "#4ade80" }) {
  const percent = target ? Math.min(100, Math.round((current / target) * 100)) : 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold text-gray-600">{label}</span>
        <span className="text-xs text-gray-400">
          {current}
          <span className="text-gray-300"> / {target}{unit}</span>
        </span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
      <p className="text-right text-[10px] text-gray-400 mt-0.5">{percent}%</p>
    </div>
  );
}