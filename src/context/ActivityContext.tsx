import { createContext, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import { activityReducer, initialState} from "../reducers/activity-reducer";
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer";




type ActivityProviderProps = {
    children: ReactNode 
}

type ActivityContextrProps = {
    state:  ActivityState
    dispatch: Dispatch<ActivityActions>
}


export const ActivityContext = createContext<ActivityContextrProps>(null!);

export const ActivityProvider = ({children}: ActivityProviderProps) => {
    const [state, dispatch] = useReducer(activityReducer, initialState)

    return (
        <ActivityContext.Provider value={{state, dispatch}}>
            {children}
            </ActivityContext.Provider>
    )
}