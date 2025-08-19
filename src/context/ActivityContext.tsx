import { createContext, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import { activityReducer, initialState} from "../reducers/activity-reducer";
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer";
import { useMemo } from "react";
import { categories } from "../data/categories";
import type { Activity } from "../types";


type ActivityProviderProps = {
    children: ReactNode 
}

type ActivityContextrProps = {
    state:  ActivityState
    dispatch: Dispatch<ActivityActions>
		caloriesConsumed: number
	  caloriesBurned: number
	  netCalories: number
		categoryName: (category: Activity['category']) => string
		isEmptyActivities: boolean
}


export const ActivityContext = createContext<ActivityContextrProps>(null!);

export const ActivityProvider = ({children}: ActivityProviderProps) => {
  const [state, dispatch] = useReducer(activityReducer, initialState)

	// Calculate total calories consumed
	const caloriesConsumed = useMemo(() => state.activities.reduce((total, activity)  => activity.category === 1 ? total + activity.calories : total, 0) , [state.activities]);
	// Calculate total calories burned
	const caloriesBurned = useMemo(
		() => state.activities.reduce((total, activity) => activity.category === 2 ? total + activity.calories : total, 0),
		[state.activities]
	);    
	// Calculate net calories
	const netCalories = useMemo(() => caloriesConsumed - caloriesBurned, [state.activities]);

	const categoryName = useMemo(() => (category: Activity['category']) => {
		const foundCategory = categories.find(cat => cat.id === category);
		return foundCategory ? foundCategory.name : 'Unknown';
	}, [state.activities]);

	const isEmptyActivities = useMemo(() => state.activities.length === 0, [state.activities]);       

	return (
			<ActivityContext.Provider 
				value={{
					state, 
					dispatch, 
					caloriesConsumed, 
					caloriesBurned, 
					netCalories,
					categoryName,
					isEmptyActivities
				}}
			>
				{children}
		</ActivityContext.Provider>
	)
}