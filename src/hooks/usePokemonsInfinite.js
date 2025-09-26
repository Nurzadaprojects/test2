import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPokemonPage } from "../utils/pokemonHelpers";

export function usePokemonsInfinite() {
    return useInfiniteQuery({
        queryKey: ["pokemons"],
        queryFn: ({ pageParam = 0 }) => fetchPokemonPage({ pageParam }),
        getNextPageParam: (lastPage) => {
            if (!lastPage.next) return undefined;
            const url = new URL(lastPage.next);
            return url.searchParams.get("offset");
        },
        staleTime: 1000 * 60 * 2,
    });
}
