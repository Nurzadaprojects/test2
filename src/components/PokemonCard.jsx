import React, { useState, useMemo } from "react";
import { Card, Button, Avatar, message, Space } from "antd";
import { fetchPokemonByName } from "../utils/pokemonHelpers";
import { useStore } from "../store/useStore";

export default function PokemonCard({ short, detailedCache, setDetailedCache }) {
    const { catchPokemon, collection } = useStore();
    const [loading, setLoading] = useState(false);

    const idFromUrl = useMemo(() => {
        try {
            const parts = short.url.split("/").filter(Boolean);
            return Number(parts[parts.length - 1]);
        } catch {
            return null;
        }
    }, [short.url]);

    const cached = detailedCache[short.name];

    async function handleCatch() {
        if (collection.find((p) => p.name === short.name)) {
            message.info(`${short.name} уже в коллекции`);
            return;
        }
        setLoading(true);
        try {
            let details = cached;
            if (!details) {
                details = await fetchPokemonByName(short.name);
                setDetailedCache((s) => ({ ...s, [short.name]: details }));
            }
            catchPokemon(details);
        } catch {
            message.error("Ошибка при попытке поймать покемона");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Card hoverable style={{ textAlign: "center" }} bodyStyle={{ padding: 12 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                <Avatar size={80} src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idFromUrl}.png`} />
            </div>
            <div style={{ textTransform: "capitalize", fontWeight: 600 }}>{short.name}</div>
            <div style={{ marginTop: 8 }}>
                <Space>
                    <Button size="small" onClick={handleCatch} loading={loading} type="primary">Поймать</Button>
                </Space>
            </div>
        </Card>
    );
}
