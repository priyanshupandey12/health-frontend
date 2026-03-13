
import { useState } from "react";
import { Plus } from "lucide-react";
import MealCard from "./MealCard";
import AddMealModal from "./AddMealModal";

const MEAL_CONFIG = {
  pre_breakfast: { label: "Pre Breakfast", emoji: "🌅", color: "bg-orange-50  text-orange-500" },
  breakfast:     { label: "Breakfast",     emoji: "🍳", color: "bg-yellow-50  text-yellow-600" },
  lunch:         { label: "Lunch",         emoji: "🍱", color: "bg-green-50   text-green-600"  },
  dinner:        { label: "Dinner",        emoji: "🌙", color: "bg-blue-50    text-blue-500"   },
  snack:         { label: "Snack",         emoji: "🥜", color: "bg-purple-50  text-purple-500" },
};

export default function MealSection({ mealType, entries = [] }) {
  const [showModal, setShowModal] = useState(false);
  const [editEntry, setEditEntry] = useState(null);

  const config = MEAL_CONFIG[mealType];
  const totalCals = entries.reduce((sum, e) => sum + (e.nutrition?.calories || 0), 0);

  const handleEdit = (entry) => {
    setEditEntry(entry);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setEditEntry(null);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Section header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
          <div className="flex items-center gap-2">
            <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-base ${config.color}`}>
              {config.emoji}
            </span>
            <div>
              <p className="font-bold text-gray-800 text-sm">{config.label}</p>
              {entries.length > 0 && (
                <p className="text-xs text-gray-400">{totalCals} kcal · {entries.length} items</p>
              )}
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f0fdf4] hover:bg-[#dcfce7] text-[#1a4a2e] rounded-xl text-xs font-semibold transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>

        {/* Entries */}
        <div className="p-3 space-y-2">
          {entries.length === 0 ? (
            <p className="text-center text-xs text-gray-400 py-4">
              Kuch log nahi kiya abhi tak.{" "}
              <button
                onClick={() => setShowModal(true)}
                className="text-[#2d6a4f] font-semibold hover:underline"
              >
                Add karo
              </button>
            </p>
          ) : (
            entries.map((entry) => (
              <MealCard key={entry._id} entry={entry} onEdit={handleEdit} />
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <AddMealModal
          defaultMealType={mealType}
          editEntry={editEntry}
          onClose={handleClose}
        />
      )}
    </>
  );
}