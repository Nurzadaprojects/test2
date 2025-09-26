import axios from "axios";

export const POKEMON_PAGE_SIZE = 20;

export async function fetchPokemonPage({ pageParam = 0 }) {
    const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_PAGE_SIZE}&offset=${pageParam}`);
    return res.data;
}

export async function fetchPokemonByName(name) {
    const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    return res.data;
}

export function normalizePokemon(details) {
    return {
        id: details.id,
        name: details.name,
        types: details.types.map((t) => t.type.name),
        stats: details.stats.map((s) => ({ name: s.stat.name, base_stat: s.base_stat })),
    };
}

export function calcTotalStats(p) {
    if (!p || !p.stats) return 0;
    return p.stats.reduce((s, st) => s + st.base_stat, 0);
}

export function getStat(p, statName) {
    const st = p.stats.find((s) => s.name === statName) || { base_stat: 0 };
    return st.base_stat;
}

export function capitalize(s) {
    if (!s) return s;
    return s[0].toUpperCase() + s.slice(1);
}
