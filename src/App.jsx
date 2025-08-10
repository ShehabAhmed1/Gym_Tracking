import React, { useState, useEffect } from "react";
import {
  Calendar,
  Dumbbell,
  Utensils,
  Edit3,
  Save,
  X,
  Plus,
  Trash2,
  Weight,
} from "lucide-react";

// Updated Lean Bulking Plan - 5 Days
const initialWorkoutData = {
  Tuesday: {
    name: "يوم الدفع (صدر – أكتاف أمامية – ترايسبس)",
    exercises: [
      { name: "ضغط صدر بالبار", sets: 4, reps: "8", weight: "20 lbs" },
      {
        name: "ضغط كتف علوي (بار أو دمبل)",
        sets: 4,
        reps: "10",
        weight: "185 lbs",
      },
      { name: "ضغط مائل بالدمبل", sets: 3, reps: "12", weight: "185 lbs" },
      { name: "رفع جانبي بالدمبل", sets: 3, reps: "15", weight: "185 lbs" },
      {
        name: "تمارين الترايسبس بالبار أو بمساعدة",
        sets: 3,
        reps: "10",
        weight: "20 lbs",
      },
      {
        name: "تمرين الحبل (كابل) للترايسبس",
        sets: 3,
        reps: "12",
        weight: "20 lbs",
      },
      { name: "بلانك", sets: 3, reps: "30–45 ثانية", weight: "20 lbs" },
    ],
  },

  Wednesday: {
    name: "يوم السحب (ظهر – بايسبس – أكتاف خلفية)",
    exercises: [
      {
        name: "ديدليفت (وزن خفيف/متوسط)",
        sets: 4,
        reps: "6–8",
        weight: "185 lbs",
      },
      { name: "سحب علوي أو عقلة", sets: 4, reps: "10", weight: "185 lbs" },
      { name: "تمرين التجديف بالبار", sets: 4, reps: "10", weight: "185 lbs" },
      {
        name: "سحب وجه بالكابل (لأكتاف خلفية)",
        sets: 3,
        reps: "15",
        weight: "185 lbs",
      },
      { name: "تمرين بايسبس بالدمبل", sets: 3, reps: "12", weight: "185 lbs" },
      { name: "تمرين المطرقة", sets: 3, reps: "12", weight: "185 lbs" },
      { name: "رفع أرجل معلق (للبطن)", sets: 3, reps: "15", weight: "185 lbs" },
    ],
  },

  Friday: {
    name: "أرجل + بطن",
    exercises: [
      { name: "سكوات بالبار", sets: 4, reps: "8", weight: "185 lbs" },
      {
        name: "ديدليفت روماني (لأوتار الركبة)",
        sets: 4,
        reps: "10",
        weight: "185 lbs",
      },
      { name: "ضغط الأرجل", sets: 3, reps: "12", weight: "185 lbs" },
      { name: "لانجز المشي", sets: 3, reps: "12 لكل رجل", weight: "185 lbs" },
      { name: "رفع سمانة واقف", sets: 4, reps: "15", weight: "185 lbs" },
      { name: "رفع سمانة جالس", sets: 3, reps: "15", weight: "185 lbs" },
      { name: "اللف الروسي (للبطن)", sets: 3, reps: "20", weight: "185 lbs" },
    ],
  },

  Saturday: {
    name: "تضخيم الجزء العلوي (تركيز كامل علوي)",
    exercises: [
      { name: "ضغط مائل بالبار", sets: 4, reps: "10", weight: "185 lbs" },
      {
        name: "تمرين التجديف (كابل أو بار)",
        sets: 4,
        reps: "10",
        weight: "185 lbs",
      },
      { name: "ضغط أرنولد بالدمبل", sets: 3, reps: "12", weight: "185 lbs" },
      { name: "عقلة أو تشن أب", sets: 3, reps: "10", weight: "185 lbs" },
      { name: "فلاي بالدمبل", sets: 3, reps: "15", weight: "185 lbs" },
      {
        name: "بايسبس بالبار + سكل كراشر (سوبر ست)",
        sets: 3,
        reps: "12",
        weight: "185 lbs",
      },
      { name: "تمارين البطن بالدراجة", sets: 3, reps: "20", weight: "185 lbs" },
    ],
  },

  Sunday: {
    name: "ذراع + بطن أو استشفاء نشط",
    exercises: [
      { name: "بايسبس بالبار", sets: 4, reps: "10", weight: "185 lbs" },
      {
        name: "ترايسبس بالدمبل فوق الرأس",
        sets: 4,
        reps: "10",
        weight: "185 lbs",
      },
      {
        name: "بايسبس مركز أو بالكابل",
        sets: 3,
        reps: "12",
        weight: "185 lbs",
      },
      {
        name: "تمرين الدفع الخلفي للترايسبس (كابل)",
        sets: 3,
        reps: "12",
        weight: "185 lbs",
      },
      {
        name: "رفع الأرجل مستلقيًا (بطن)",
        sets: 3,
        reps: "15",
        weight: "185 lbs",
      },
      {
        name: "بلانك مع لمس الكتف",
        sets: 3,
        reps: "30 ثانية",
        weight: "185 lbs",
      },
      {
        name: "مشية سريعة / كارديو خفيف (اختياري)",
        sets: 1,
        reps: "20 دقيقة",
        weight: "185 lbs",
      },
    ],
  },
};

const initialNutritionData = {
  Breakfast: {
    title: "الإفطار (8–9 صباحًا)",
    ingredients: [
      "3 بيضات كاملة + 1 بياض",
      "2 شريحة توست بني / رغيف بلدي صغير",
      "1 معلقة زيت زيتون / جبنة قريش",
      "كوب حليب كامل الدسم",
    ],
    calories: 500,
    protein: "25g",
    carbs: "30g",
    fat: "20g",
  },

  Snack1: {
    title: "سناك 1 (11–12 ظهرًا)",
    ingredients: [
      "موزة + زبادي + 7 حبات لوز أو فول سوداني",
      "أو: ساندويتش جبنة قريش وخس",
    ],
    calories: 300,
    protein: "15g",
    carbs: "35g",
    fat: "10g",
  },

  Lunch: {
    title: "الغداء (2–3 مساءً)",
    ingredients: [
      "150 جم صدور دجاج / لحمة مشوية",
      "1.5 كوب رز أو مكرونة أو بطاطس",
      "طبق سلطة كبير + زيت زيتون",
      "كوب لبن أو زبادي",
    ],
    calories: 700,
    protein: "35g",
    carbs: "60g",
    fat: "15g",
  },

  PreWorkout: {
    title: "سناك 2 (قبل التمرين)",
    ingredients: [
      "ثمرة فاكهة + 1 تمر",
      "1 رغيف بلدي صغير + معلقة عسل أو مربى",
      "أو: عصير + 1 معلقة بروتين بودر (اختياري)",
    ],
    calories: 300,
    protein: "10g",
    carbs: "40g",
    fat: "5g",
  },

  PostWorkout: {
    title: "بعد التمرين (مهم جدًا)",
    ingredients: [
      "1 موزة + سكوب بروتين (لو متاح)",
      "أو: 2 بيضة + بطاطس مهروسة أو توست",
    ],
    calories: 350,
    protein: "20–25g",
    carbs: "30–40g",
    fat: "10g",
  },

  Dinner: {
    title: "العشاء (قبل النوم)",
    ingredients: ["زبادي + شوفان", "أو: جبنة قريش + خيار", "أو: بيضة + لبن"],
    calories: 350,
    protein: "15–20g",
    carbs: "20g",
    fat: "10g",
  },
};
// const initialNutritionData_Day2 = {
//   Breakfast: {
//     title: "الإفطار (8–9 صباحًا)",
//     ingredients: [
//       "2 بيضة مسلوقة + 2 شريحة جبنة قريش",
//       "رغيف بلدي صغير أو 1 توست أسمر",
//       "1 حبة خيار + 1 طماطم",
//       "كوب شاي بحليب أو قهوة سادة",
//     ],
//     calories: 480,
//     protein: "22g",
//     carbs: "28g",
//     fat: "18g",
//   },

//   Snack1: {
//     title: "سناك 1 (11–12 ظهرًا)",
//     ingredients: [
//       "كوب زبادي + 1 ملعقة شوفان",
//       "حفنة مكسرات (10 حبات لوز أو 7 جوز)",
//     ],
//     calories: 320,
//     protein: "14g",
//     carbs: "30g",
//     fat: "15g",
//   },

//   Lunch: {
//     title: "الغداء (2–3 مساءً)",
//     ingredients: [
//       "120 جم لحم مشوي أو كفتة مشوية",
//       "كوب بطاطس مشوية أو مكرونة",
//       "سلطة خضراء + 1 ملعقة زيت زيتون",
//       "كوب لبن أو زبادي خالي الدسم",
//     ],
//     calories: 720,
//     protein: "33g",
//     carbs: "60g",
//     fat: "18g",
//   },

//   PreWorkout: {
//     title: "سناك 2 (قبل التمرين)",
//     ingredients: [
//       "ثمرة تفاح أو برتقال",
//       "1 شريحة توست + معلقة مربى أو عسل نحل",
//     ],
//     calories: 280,
//     protein: "8g",
//     carbs: "38g",
//     fat: "5g",
//   },

//   PostWorkout: {
//     title: "بعد التمرين (مهم جدًا)",
//     ingredients: [
//       "سكوب بروتين + 1 موزة",
//       "أو: 2 بيضة + توست بني",
//     ],
//     calories: 370,
//     protein: "23g",
//     carbs: "35g",
//     fat: "8g",
//   },

//   Dinner: {
//     title: "العشاء (قبل النوم)",
//     ingredients: [
//       "2 ملعقة جبنة قريش + نصف رغيف",
//       "كوب زبادي + خيارة",
//       "أو: بيضة مسلوقة + توست",
//     ],
//     calories: 350,
//     protein: "18g",
//     carbs: "22g",
//     fat: "10g",
//   },
// };

const App = () => {
  // Initialize with data from localStorage or default data
  const [workoutData, setWorkoutData] = useState(() => {
    // In a real environment, this would work with localStorage
    // For Claude.ai artifacts, we'll use a fallback to in-memory storage
    const storageKey = "gymTracker_workouts";
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : initialWorkoutData;
      }
    } catch (error) {
      console.log("localStorage not available, using in-memory storage");
    }
    return initialWorkoutData;
  });

  const [nutritionData, setNutritionData] = useState(() => {
    const storageKey = "gymTracker_nutrition";
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : initialNutritionData;
      }
    } catch (error) {
      console.log("localStorage not available, using in-memory storage");
    }
    return initialNutritionData;
  });

  const [activeTab, setActiveTab] = useState("workout");
  const [editMode, setEditMode] = useState(false);
  const [weightEditMode, setWeightEditMode] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);

  const days = ["Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"];
  const meals = Object.keys(nutritionData);

  // Save to localStorage whenever workout data changes
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem(
          "gymTracker_workouts",
          JSON.stringify(workoutData)
        );
      }
    } catch (error) {
      console.log("localStorage save failed, data stored in session memory");
    }
  }, [workoutData]);

  // Save to localStorage whenever nutrition data changes
  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem(
          "gymTracker_nutrition",
          JSON.stringify(nutritionData)
        );
      }
    } catch (error) {
      console.log("localStorage save failed, data stored in session memory");
    }
  }, [nutritionData]);

  const updateExerciseWeight = (day, exerciseIndex, newWeight) => {
    setWorkoutData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        exercises: prev[day].exercises.map((exercise, index) =>
          index === exerciseIndex
            ? { ...exercise, weight: newWeight }
            : exercise
        ),
      },
    }));
  };

  const addExercise = (day) => {
    const newExercise = {
      name: "New Exercise",
      sets: 3,
      reps: "8-10",
      weight: "0 lbs",
    };
    setWorkoutData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        exercises: [...prev[day].exercises, newExercise],
      },
    }));
  };

  const removeExercise = (day, index) => {
    setWorkoutData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        exercises: prev[day].exercises.filter((_, i) => i !== index),
      },
    }));
  };

  const updateExercise = (day, index, field, value) => {
    setWorkoutData((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        exercises: prev[day].exercises.map((exercise, i) =>
          i === index ? { ...exercise, [field]: value } : exercise
        ),
      },
    }));
  };

  const addIngredient = (meal) => {
    setNutritionData((prev) => ({
      ...prev,
      [meal]: {
        ...prev[meal],
        ingredients: [...prev[meal].ingredients, "New ingredient"],
      },
    }));
  };

  const removeIngredient = (meal, index) => {
    setNutritionData((prev) => ({
      ...prev,
      [meal]: {
        ...prev[meal],
        ingredients: prev[meal].ingredients.filter((_, i) => i !== index),
      },
    }));
  };

  const updateIngredient = (meal, index, value) => {
    setNutritionData((prev) => ({
      ...prev,
      [meal]: {
        ...prev[meal],
        ingredients: prev[meal].ingredients.map((ingredient, i) =>
          i === index ? value : ingredient
        ),
      },
    }));
  };

  const WorkoutCard = ({ day, dayData }) => (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-3 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <Dumbbell className="text-white flex-shrink-0" size={20} />
            <div className="min-w-0">
              <h3 className="text-white font-bold text-base sm:text-lg truncate">
                {day}
              </h3>
              <p className="text-blue-100 text-xs sm:text-sm truncate">
                {dayData.name}
              </p>
            </div>
          </div>
          {editMode && (
            <div className="flex space-x-2 flex-shrink-0">
              <button
                onClick={() => addExercise(day)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-lg transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-3 sm:p-6">
        <div className="space-y-3 sm:space-y-4">
          {dayData.exercises.map((exercise, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-3 sm:p-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {editMode ? (
                    <>
                      <input
                        type="text"
                        value={exercise.name}
                        onChange={(e) =>
                          updateExercise(day, index, "name", e.target.value)
                        }
                        className="col-span-2 sm:col-span-1 font-semibold text-gray-800 bg-white border rounded px-2 py-1 text-xs sm:text-sm"
                      />
                      <input
                        type="number"
                        value={exercise.sets}
                        onChange={(e) =>
                          updateExercise(
                            day,
                            index,
                            "sets",
                            parseInt(e.target.value)
                          )
                        }
                        className="text-xs sm:text-sm bg-white border rounded px-2 py-1"
                        placeholder="Sets"
                      />
                      <input
                        type="text"
                        value={exercise.reps}
                        onChange={(e) =>
                          updateExercise(day, index, "reps", e.target.value)
                        }
                        className="text-xs sm:text-sm bg-white border rounded px-2 py-1"
                        placeholder="Reps"
                      />
                      <div className="relative">
                        <input
                          type="text"
                          value={exercise.weight}
                          onChange={(e) =>
                            updateExercise(day, index, "weight", e.target.value)
                          }
                          className="w-full text-xs sm:text-sm bg-white border rounded px-2 py-1"
                          placeholder="Weight"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="col-span-2 sm:col-span-1 font-semibold text-gray-800 text-sm sm:text-base truncate">
                        {exercise.name}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        <span className="sm:hidden font-medium">Sets: </span>
                        {exercise.sets}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        <span className="sm:hidden font-medium">Reps: </span>
                        {exercise.reps}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-xs sm:text-sm text-gray-600 flex-1 truncate">
                          <span className="sm:hidden font-medium">
                            Weight:{" "}
                          </span>
                          {exercise.weight}
                        </div>
                        {weightEditMode && (
                          <button
                            onClick={() =>
                              setEditingExercise(`${day}-${index}`)
                            }
                            className="ml-2 text-blue-500 hover:text-blue-700 p-1 flex-shrink-0"
                          >
                            <Weight size={14} />
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
                {editMode && (
                  <button
                    onClick={() => removeExercise(day, index)}
                    className="self-start lg:self-center text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              {/* Weight Quick Edit Modal */}
              {editingExercise === `${day}-${index}` && (
                <div className="mt-3 p-3 bg-blue-50 rounded-lg border">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="text"
                      value={exercise.weight}
                      onChange={(e) =>
                        updateExerciseWeight(day, index, e.target.value)
                      }
                      className="flex-1 px-3 py-2 border rounded-lg text-sm"
                      placeholder="Enter new weight..."
                      autoFocus
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setEditingExercise(null)}
                        className="flex-1 sm:flex-none px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
                      >
                        <Save size={16} className="inline mr-1" />
                        Save
                      </button>
                      <button
                        onClick={() => setEditingExercise(null)}
                        className="flex-1 sm:flex-none px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const NutritionCard = ({ meal, mealData }) => (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="bg-gradient-to-r from-green-500 to-green-600 px-3 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3 min-w-0">
            <Utensils className="text-white flex-shrink-0" size={20} />
            <div className="min-w-0">
              <h3 className="text-white font-bold text-base sm:text-lg truncate">
                {meal}
              </h3>
              <p className="text-green-100 text-xs sm:text-sm truncate">
                {mealData.title}
              </p>
            </div>
          </div>
          {editMode && (
            <button
              onClick={() => addIngredient(meal)}
              className="self-start sm:self-center bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-lg transition-colors flex-shrink-0"
            >
              <Plus size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="p-3 sm:p-6">
        <div className="space-y-2 sm:space-y-3 mb-4">
          {mealData.ingredients.map((ingredient, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-gray-50 rounded-lg p-2 sm:p-3"
            >
              {editMode ? (
                <input
                  type="text"
                  value={ingredient}
                  onChange={(e) =>
                    updateIngredient(meal, index, e.target.value)
                  }
                  className="flex-1 bg-white border rounded px-2 py-1 mr-2 text-xs sm:text-sm"
                />
              ) : (
                <span className="text-gray-700 text-xs sm:text-sm flex-1 pr-2">
                  {ingredient}
                </span>
              )}
              {editMode && (
                <button
                  onClick={() => removeIngredient(meal, index)}
                  className="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <div className="flex space-x-4 sm:space-x-6">
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-orange-600">
                {mealData.calories}
              </div>
              <div className="text-xs text-gray-500">Calories</div>
            </div>
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-blue-600">
                {mealData.protein}
              </div>
              <div className="text-xs text-gray-500">Protein</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-4 sm:h-16 gap-4 sm:gap-0">
            <div className="flex items-center space-x-3">
              <Calendar className="text-blue-600" size={28} />
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Fitness Tracker
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab("workout")}
                  className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "workout"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Dumbbell size={16} className="inline mr-1 sm:mr-2" />
                  Workouts
                </button>
                <button
                  onClick={() => setActiveTab("nutrition")}
                  className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "nutrition"
                      ? "bg-white text-green-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Utensils size={16} className="inline mr-1 sm:mr-2" />
                  Nutrition
                </button>
              </div>

              <div className="flex space-x-2">
                {activeTab === "workout" && (
                  <button
                    onClick={() => setWeightEditMode(!weightEditMode)}
                    className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                      weightEditMode
                        ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
                        : "bg-purple-50 text-purple-600 hover:bg-purple-100"
                    }`}
                  >
                    <Weight size={16} />
                    <span className="hidden sm:inline">
                      {weightEditMode ? "Weight Mode" : "Quick Weight"}
                    </span>
                    <span className="sm:hidden">Weight</span>
                  </button>
                )}

                <button
                  onClick={() => setEditMode(!editMode)}
                  className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                    editMode
                      ? "bg-red-100 text-red-700 hover:bg-red-200"
                      : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                  }`}
                >
                  {editMode ? <X size={16} /> : <Edit3 size={16} />}
                  <span>{editMode ? "Cancel" : "Edit"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {activeTab === "workout" && (
          <div>
            <div className="mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Weekly Workout Plan
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Your personalized training schedule for optimal results
              </p>
              {weightEditMode && (
                <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <p className="text-purple-700 text-sm flex items-center">
                    <Weight size={16} className="mr-2" />
                    Weight edit mode is ON - Click the weight icon next to any
                    exercise to update weights
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
              {days.map((day) => (
                <WorkoutCard key={day} day={day} dayData={workoutData[day]} />
              ))}
            </div>
          </div>
        )}

        {activeTab === "nutrition" && (
          <div>
            <div className="mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Daily Nutrition Plan
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Fuel your body with the right nutrients throughout the day
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {meals.map((meal) => (
                <NutritionCard
                  key={meal}
                  meal={meal}
                  mealData={nutritionData[meal]}
                />
              ))}
            </div>

            {/* Daily Totals */}
            <div className="mt-6 sm:mt-8 bg-white rounded-xl shadow-lg p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
                Daily Totals
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-orange-600">
                    {Object.values(nutritionData).reduce(
                      (sum, meal) => sum + meal.calories,
                      0
                    )}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Total Calories
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                    {Object.values(nutritionData).reduce(
                      (sum, meal) => sum + parseInt(meal.protein),
                      0
                    )}
                    g
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Total Protein
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-purple-600">
                    5
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">Meals</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-green-600">
                    7
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    Days/Week
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white border-t mt-8 sm:mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p className="mb-2 text-sm sm:text-base">
              💪 Stay consistent, track your progress, achieve your goals!
            </p>
            <p className="text-xs sm:text-sm">
              Weight changes are automatically saved. Update workout plans by
              editing the code.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
