import { useState, useEffect } from "react";
import { X, Search, Loader2 } from "lucide-react";
import useRecordStore from "../../store/recordStore";
import { searchFoodsAPI } from "../../services/food";
import useDebounce from "../../hooks/useDebounce";

const PORTION_UNITS  = ["katori", "bowl", "glass", "plate", "tablespoon", "teaspoon", "mutthi", "piece", "grams"];
const PORTION_SIZES  = ["small", "medium", "large", "standard"];
const MEAL_TYPES     = ["pre_breakfast", "breakfast", "lunch", "dinner", "snack"];

const MEAL_LABELS = {
  pre_breakfast: "Pre Breakfast",
  breakfast:     "Breakfast",
  lunch:         "Lunch",
  dinner:        "Dinner",
  snack:         "Snack",
};

export default function AddMealModal({ defaultMealType = "breakfast", onClose, editEntry = null }) {
  const { addMeal, editMeal } = useRecordStore();

  // Search state
  const [query, setQuery]         = useState("");
  const [results, setResults]     = useState([]);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected]   = useState(null);

  // Form state
  const [mealType,    setMealType]    = useState(defaultMealType);
  const [portionUnit, setPortionUnit] = useState("katori");
  const [portionSize, setPortionSize] = useState("medium");
  const [quantity,    setQuantity]    = useState(1);
  const [note,        setNote]        = useState("");
  const [submitting,  setSubmitting]  = useState(false);
  const [error,       setError]       = useState("");

  const debouncedQuery = useDebounce(query, 500);

  // If editing — prefill form
  useEffect(() => {
    if (editEntry) {
      setSelected({ _id: editEntry.item?._id, name: editEntry.foodName });
      setMealType(editEntry.mealType);
      setPortionUnit(editEntry.portionUnit);
      setPortionSize(editEntry.portionSize);
      setQuantity(editEntry.quantity);
      setNote(editEntry.note || "");
    }
  }, [editEntry]);

  // Search foods on debounced query
  useEffect(() => {
    if (!debouncedQuery.trim() || debouncedQuery.length < 2) {
      setResults([]);
      return;
    }
    const search = async () => {
      setSearching(true);
      try {
        const data = await searchFoodsAPI(debouncedQuery);
        setResults(data.results || []);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    };
    search();
  }, [debouncedQuery]);

  const handleSelect = (food) => {
    setSelected(food);
    setQuery(food.name);
    setResults([]);
  };

  const handleSubmit = async () => {
    if (!selected && !editEntry) {
      setError("Pehle koi food select karo.");
      return;
    }
    if (quantity < 0.25) {
      setError("Quantity kam se kam 0.25 honi chahiye.");
      return;
    }

    setSubmitting(true);
    setError("");

    let result;
    if (editEntry) {
      result = await editMeal(editEntry._id, editEntry.mealType, {
        portionUnit, portionSize, quantity: parseFloat(quantity), note,
      });
    } else {
      result = await addMeal({
        mealType,
        itemId: selected._id,
        portionUnit,
        portionSize,
        quantity: parseFloat(quantity),
        note,
      });
    }

    setSubmitting(false);
    if (result.success) onClose();
    else setError("Kuch problem aayi. Dobara try karo.");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="font-black text-gray-900 text-lg">
            {editEntry ? "Meal Edit Karo" : "Meal Add Karo"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">

          {/* Error */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Food Search — hide on edit */}
          {!editEntry && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Food Dhundho
              </label>
              <div className="relative">
                {searching
                  ? <Loader2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 animate-spin" />
                  : <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                }
                <input
                  type="text"
                  placeholder="Dal, Chawal, Roti, Chicken..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (!e.target.value) setSelected(null);
                  }}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] focus:ring-2 focus:ring-[#4ade80]/20"
                />
              </div>

              {/* Search results dropdown */}
              {results.length > 0 && (
                <div className="mt-1 border border-gray-100 rounded-xl overflow-hidden shadow-lg">
                  {results.map((food) => (
                    <button
                      key={food._id}
                      onClick={() => handleSelect(food)}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#f0fdf4] transition-colors text-left border-b border-gray-50 last:border-0"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{food.name}</p>
                        {food.localName && (
                          <p className="text-xs text-gray-400">{food.localName}</p>
                        )}
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                        {food.calories} kcal/100g
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Selected food */}
              {selected && (
                <div className="mt-2 flex items-center gap-2 p-2.5 bg-[#f0fdf4] border border-[#4ade80]/30 rounded-xl">
                  <span className="text-[#4ade80]">✓</span>
                  <span className="text-sm font-semibold text-[#1a4a2e]">{selected.name}</span>
                </div>
              )}
            </div>
          )}

          {/* Meal Type */}
          {!editEntry && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Meal Type
              </label>
              <div className="flex flex-wrap gap-2">
                {MEAL_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setMealType(type)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      mealType === type
                        ? "bg-[#4ade80] text-[#1a4a2e]"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {MEAL_LABELS[type]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Portion Unit */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Portion Unit
            </label>
            <select
              value={portionUnit}
              onChange={(e) => setPortionUnit(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80] bg-white"
            >
              {PORTION_UNITS.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>

          {/* Portion Size — hide for grams/piece */}
          {!["grams", "piece", "tablespoon", "teaspoon"].includes(portionUnit) && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Size
              </label>
              <div className="flex gap-2">
                {PORTION_SIZES.filter(s => s !== "standard").map((size) => (
                  <button
                    key={size}
                    onClick={() => setPortionSize(size)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                      portionSize === size
                        ? "bg-[#4ade80] text-[#1a4a2e]"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Kitna? {portionUnit === "grams" ? "(grams mein)" : `(${portionUnit} count)`}
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(0.25, parseFloat((q - 0.25).toFixed(2))))}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 font-bold text-gray-600 flex items-center justify-center text-lg"
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                min="0.25"
                step="0.25"
                onChange={(e) => setQuantity(e.target.value)}
                className="flex-1 text-center py-2.5 border border-gray-200 rounded-xl text-sm font-bold focus:outline-none focus:border-[#4ade80]"
              />
              <button
                onClick={() => setQuantity((q) => parseFloat((parseFloat(q) + 0.25).toFixed(2)))}
                className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 font-bold text-gray-600 flex items-center justify-center text-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Note <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="Thoda ghee tha..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4ade80]"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={submitting || (!selected && !editEntry)}
            className="w-full py-3.5 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4a2e] font-bold rounded-xl text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {submitting
              ? "Saving..."
              : editEntry ? "Update Karo" : "Add Karo"
            }
          </button>
        </div>
      </div>
    </div>
  );
}