import React from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { usePokemonContext } from "./pokemon-provider";
import { useLazyPokemonQuery } from "./pokemon-queries";

export const PokemonForm = () => {
    const { dispatch } = usePokemonContext();
    const [pokemon, setPokemon] = React.useState<string>("");
    const { fetchPokemon, data } = useLazyPokemonQuery();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { target } = event;
        setPokemon(target.value);
    };

    const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        fetchPokemon(pokemon);
    };

    React.useEffect(() => {
        if (data && dispatch) {
            dispatch({
                type: "catch",
                payload: {
                    pokemon: {
                        id: String(data.id),
                        name: data.name,
                        image: data.sprites.front_default,
                    },
                },
            });
        }
    }, [data, dispatch]);

    return (
        <form onSubmit={onSubmit}>
            <label htmlFor="pokemonSearch">
                Pokemon
                <input
                    id="pokemonSearch"
                    name="pokemonSearch"
                    type="text"
                    onChange={handleChange}
                    placeholder="Enter a pokemon name"
                />
            </label>
            <button type="submit">Catch Pokemon</button>
        </form>
    );
};

type PokemonFormValue = {
    pokemon: string;
};

export const PokemonFormHook = () => {
    const { dispatch } = usePokemonContext();
    const { fetchPokemon, data } = useLazyPokemonQuery();
    const { register, handleSubmit } = useForm<PokemonFormValue>();

    const onSubmit: SubmitHandler<PokemonFormValue> = (formData: PokemonFormValue) =>
        fetchPokemon(formData.pokemon);

    React.useEffect(() => {
        if (data && dispatch) {
            dispatch({
                type: "catch",
                payload: {
                    pokemon: {
                        id: String(data.id),
                        name: data.name,
                        image: data.sprites.front_default,
                    },
                },
            });
        }
    }, [data, dispatch]);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="pokemon">
                Pokemon
                <input {...register("pokemon")} type="text" placeholder="Enter a pokemon name" />
            </label>
            <button type="submit">Catch Pokemon</button>
        </form>
    );
};
