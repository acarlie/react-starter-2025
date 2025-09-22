import { usePokemonContext } from "./pokemon-provider";

export const PokemonList = () => {
    const {
        state: { list },
    } = usePokemonContext();

    return (
        <ul>
            {list.map((pokemon) => {
                return (
                    <li key={pokemon.id}>
                        {pokemon.name}
                        <img src={pokemon.image} alt="" />
                    </li>
                );
            })}
        </ul>
    );
};
