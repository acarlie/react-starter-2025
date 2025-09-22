import React from "react";

export type PokemonData = {
    name: string;
    id: number;
    sprites: {
        front_default: string;
        [key: string]: string;
    };
    // For partial typing
    // [key: string]: any;
};

export const usePokemonQuery = (pokemon: string) => {
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [isError, setIsError] = React.useState<boolean>(false);
    const [error, setError] = React.useState<Error | null>(null);
    const [data, setData] = React.useState<PokemonData>();

    React.useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
            .then((res) => {
                if (!res.ok) {
                    const NetworkError = new Error("NetworkError: Unable to fetch pokemon");
                    NetworkError.name = "NetworkError";
                    throw NetworkError;
                }

                const resData = res.json();
                return resData;
            })
            .then((resData) => {
                setData(resData);
            })
            .catch((err) => {
                setIsError(true);
                setError(err);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [pokemon]);

    return {
        error,
        isError,
        isLoading,
        data,
    };
};

export const useLazyPokemonQuery = () => {
    // Set state variables for return
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [isError, setIsError] = React.useState<boolean>(false);
    const [error, setError] = React.useState<Error | null>(null);
    const [data, setData] = React.useState<PokemonData>();

    // Controller ref to abort current call if called again
    const controllerRef = React.useRef(new AbortController());

    // Create lazy method to return
    const fetchPokemon = React.useCallback(async (pokemon: string) => {
        setIsError(false);
        setError(null);
        setIsLoading(true);

        if (controllerRef.current) {
            // If there is a current controller abort
            controllerRef.current.abort();
        }

        controllerRef.current = new AbortController();

        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`, {
                signal: controllerRef.current.signal,
            });

            if (!res.ok) {
                const NetworkError = new Error("NetworkError: Unable to fetch pokemon");
                NetworkError.name = "NetworkError";
                throw NetworkError;
            }

            const resData = await res.json();
            setData(resData);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            if (err?.name && err.name !== "AbortError") {
                setIsError(true);
                setError(err);
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        isLoading,
        isError,
        error,
        data,
        fetchPokemon,
    };
};
