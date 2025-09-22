import React from "react";
import { pokemonReducer, type PokemonAction, type PokemonState } from "./pokemon-reducer";

export type PokemonContextProps = {
    dispatch?: React.Dispatch<PokemonAction>;
    state: PokemonState;
};

export const PokemonContext = React.createContext<PokemonContextProps | undefined>(undefined);

export function usePokemonContext() {
    const context = React.useContext(PokemonContext);

    if (!context) {
        const error = new Error("ContextError: PokemonContext is undefined");
        error.name = "ContextError";
        throw error;
    }

    return context;
}

export const PokemonProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = React.useReducer(pokemonReducer, {
        list: [],
    });

    const value = React.useMemo(
        () => ({
            state,
            dispatch,
        }),
        [state, dispatch]
    );

    return <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>;
};
