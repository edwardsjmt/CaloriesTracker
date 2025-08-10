import { useMemo } from "react";
import type { Activity } from "../types";
import CalorieDisplay from "./CalorieDisplay";

type CalorieTrackerProps = {
  activities: Activity[];
};

export default function CalorieTracker({ activities }: CalorieTrackerProps) {
  // Contadores

  const CaloriesConsumed = useMemo(
    () =>
      activities.reduce((total, activity) => activity.category === 1 ? total + activity.calories : total, 0),
    [activities]
  );

  const CaloriesBurned = useMemo(() => activities.reduce((total, activity) => activity.category === 2 ? total + activity.calories : total, 0),[activities])

  const CaloriesDiferential = useMemo(() => CaloriesConsumed - CaloriesBurned, [activities])

  return (
    <>
      <h2 className="text-white font-black text-center text-4xl">Summary</h2>

      <div className="flex flex-col gap-5 mt-10 md:justify-between md:flex-row">
        <CalorieDisplay
          calories={CaloriesConsumed}
          text="Consumidas"
        />

        <CalorieDisplay
          calories={CaloriesBurned}
          text="Quemadas"
        />

        <CalorieDisplay 
          calories={CaloriesDiferential}
          text="Diferencia"
        />
        
      </div>
    </>
  )
}
