import { create } from "zustand";
import { persist } from "zustand/middleware";
import { message } from "antd";

export const useStore = create(
    persist(
        (set, get) => ({
            collection: [],
            catchPokemon: (pokemon) => {
                const exists = get().collection.find((p) => p.id === pokemon.id);
                if (!exists) {
                    set({ collection: [...get().collection, pokemon] });
                    message.success(`${pokemon.name} пойман!`);
                } else {
                    message.info(`${pokemon.name} уже в коллекции`);
                }
            },
            releasePokemon: (id) => set({ collection: get().collection.filter((p) => p.id !== id) }),
            clearCollection: () => set({ collection: [] }),
        }),
        { name: "poke-collection-storage" }
    )
);
