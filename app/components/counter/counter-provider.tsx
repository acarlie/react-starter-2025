import React from "react";
import { type CounterAction, type CounterState, counterReducer } from "./counter-reducer";

type CounterContextType = {
    state: CounterState;
    dispatch: React.Dispatch<CounterAction>;
};

export const CounterContext = React.createContext<CounterContextType | undefined>(undefined);

export const useCounterContext = () => {
    const context = React.useContext(CounterContext);

    if (!context) {
        const error = new Error("ContextError: CounterContext is undefined");
        error.name = "ContextError";
        throw error;
    }

    return context;
};

export const CounterProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = React.useReducer(counterReducer, { count: 0 });

    const value = React.useMemo(() => ({ state, dispatch }), [state, dispatch]);

    return <CounterContext.Provider value={value}>{children}</CounterContext.Provider>;
};
