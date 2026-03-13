// src/components/dashboard/MealCard.jsx
import { useState } from "react";
import { Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import useRecordStore from "../../store/recordStore";

export default function MealCard({ entry, onEdit }) {
  const { deleteMeal } = useRecordStore();
  const [expanded, setExpanded] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`"${entry.foodName}" delete karein?`)) return;
    setDeleting(true);
    await deleteMeal(entry._id, entry.mealType);
    setDeleting(false);
  };

  return (
    <div className={`bg-gray-50 rounded-xl p-3.5 transition-opacity ${deleting ? "opacity-50" : ""}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-800 text-sm truncate">{entry.foodName}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {entry.quantity} {entry.portionSize !== "standard" ? entry.portionSize : ""} {entry.portionUnit}
            {" "}·{" "}
            {entry.calculatedGrams}g
          </p>
        </div>

        {/* Calories badge */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-sm font-bold text-[#1a4a2e] bg-[#f0fdf4] px-2 py-0.5 rounded-lg">
            {entry.nutrition?.calories || 0} kcal
          </span>

          {/* Expand */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-gray-600 p-0.5"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(entry)}
            className="text-gray-400 hover:text-blue-500 p-0.5 transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>

          {/* Delete */}
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-gray-400 hover:text-red-500 p-0.5 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Expanded macros */}
      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-4 gap-2">
          {[
            { label: "Protein", value: entry.nutrition?.protein, unit: "g" },
            { label: "Carbs",   value: entry.nutrition?.carbs,   unit: "g" },
            { label: "Fats",    value: entry.nutrition?.fats,    unit: "g" },
            { label: "Fiber",   value: entry.nutrition?.fiber,   unit: "g" },
          ].map(({ label, value, unit }) => (
            <div key={label} className="text-center">
              <p className="text-[10px] text-gray-400">{label}</p>
              <p className="text-xs font-bold text-gray-700">{value || 0}{unit}</p>
            </div>
          ))}
        </div>
      )}

      {/* Note */}
      {entry.note && (
        <p className="mt-2 text-xs text-gray-400 italic">"{entry.note}"</p>
      )}
    </div>
  );
}