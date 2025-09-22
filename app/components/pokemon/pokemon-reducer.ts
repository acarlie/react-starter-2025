export type Pokemon = {
    name: string;
    image: string;
    id: string;
};

export type PokemonAction =
    | {
          type: "catch";
          payload: {
              pokemon: Pokemon;
          };
      }
    | {
          type: "release";
          payload: {
              id: string;
          };
      };

export type PokemonState = {
    lastCaught?: string;
    list: Pokemon[];
};

export const pokemonReducer = (state: PokemonState, action: PokemonAction) => {
    switch (action.type) {
        case "catch": {
            const newPokemon = action.payload.pokemon;
            const hasPokemon = state.list.some((p) => p.id === newPokemon.id);
            return hasPokemon
                ? state
                : { ...state, list: [...state.list, newPokemon], lastCaught: newPokemon.name };
            break;
        }
        case "release": {
            const pokemonId = action.payload.id;
            const list = state.list.filter((p) => p.id !== pokemonId);
            const lastCaught = list.length > 0 ? list[list.length - 1].name : undefined;

            return {
                ...state,
                list,
                lastCaught,
            };
        }
        default:
            return state;
            break;
    }
};
