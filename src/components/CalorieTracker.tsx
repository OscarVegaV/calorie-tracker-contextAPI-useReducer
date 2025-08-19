import CalorieDisplay from "./CalorieDisplay";
import { useActivity } from "../hooks/useActivity";


export default function CalorieTracker() {
  // Calculate total calories
  const { caloriesConsumed, caloriesBurned, netCalories } = useActivity();

  return (
    <>
      <h2 className="text-4xl font-black text-white text-center">
        Calorie Report
      </h2>
        {/* curso */}
        <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
          <CalorieDisplay
            calories={caloriesConsumed}
            text="Calories Consumed"
          />

          <CalorieDisplay
            calories={caloriesBurned}
            text="Calories Burned"
          />

          <CalorieDisplay
            calories={netCalories}
            text="Difference"
          />
        </div>

        {/* ia */}
        <div>
          <p className="text-white font-bold rounded-full grid-cols-1 gap-3 text-center ">
            <span className="text-6xl font-black text-lime-500">
              {caloriesConsumed} 
            </span>
            <span className="text-2xl font-bold text-white">
              Calories Consumed
            </span>
          </p>
          <p className="text-white font-bold rounded-full grid-cols-1 gap-3 text-center mt-5">
            <span className="text-6xl font-black text-lime-500">
              {caloriesBurned} 
            </span>
            <span className="text-2xl font-bold text-white">
              Calories Burned
            </span>
          </p>

        </div>
    </>
  )
}
