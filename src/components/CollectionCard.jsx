import React from "react";
import { Card, List, Avatar, Button, message } from "antd";
import { useStore } from "../store/useStore";
import { calcTotalStats } from "../utils/pokemonHelpers";

export default function CollectionCard() {
    const collection = useStore((s) => s.collection);
    const release = useStore((s) => s.releasePokemon);
    const clear = useStore((s) => s.clearCollection);

    return (
        <Card title={`Моя коллекция (${collection.length})`} style={{ marginBottom: 16 }}>
            <List
                dataSource={collection}
                renderItem={(p) => (
                    <List.Item actions={[<Button size="small" danger onClick={() => release(p.id)}>Выпустить</Button>]}>
                        <List.Item.Meta
                            avatar={<Avatar src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`} />}
                            title={<span style={{ textTransform: "capitalize" }}>{p.name}</span>}
                            description={<div>Тип: {p.types.join(", ")} • Итоговая сила: {calcTotalStats(p)}</div>}
                        />
                    </List.Item>
                )}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
                <Button danger onClick={() => { clear(); message.success("Коллекция очищена"); }}>Очистить</Button>
            </div>
        </Card>
    );
}
