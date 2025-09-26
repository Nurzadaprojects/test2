import React, { useState } from "react";
import { Card, Select, Button, Space, Row, Col, message, Badge } from "antd";
import { useStore } from "../store/useStore";
import { calcTotalStats, getStat, capitalize } from "../utils/pokemonHelpers";

export default function Arena() {
    const collection = useStore((s) => s.collection);
    const [firstId, setFirstId] = useState(null);
    const [secondId, setSecondId] = useState(null);
    const [winner, setWinner] = useState(null);

    const options = collection.map((p) => ({ label: capitalize(p.name), value: p.id }));

    function compare() {
        const p1 = collection.find((p) => p.id === firstId);
        const p2 = collection.find((p) => p.id === secondId);
        if (!p1 || !p2) {
            message.warning("Выберите двух покемонов для боя");
            return;
        }
        const total1 = calcTotalStats(p1);
        const total2 = calcTotalStats(p2);
        if (total1 === total2) {
            const atk1 = getStat(p1, "attack");
            const atk2 = getStat(p2, "attack");
            setWinner(atk1 === atk2 ? null : atk1 > atk2 ? p1 : p2);
        } else {
            setWinner(total1 > total2 ? p1 : p2);
        }
    }

    return (
        <Card title="Боевая арена">
            <Space direction="vertical" style={{ width: "100%" }}>
                <Row gutter={8}>
                    <Col span={12}>
                        <label>Первый боец</label>
                        <Select
                            placeholder="Выбрать покемона"
                            options={options}
                            value={firstId}
                            onChange={setFirstId}
                            style={{ width: "100%" }}
                            disabled={options.length < 2}
                        />
                    </Col>
                    <Col span={12}>
                        <label>Второй боец</label>
                        <Select
                            placeholder="Выбрать покемона"
                            options={options}
                            value={secondId}
                            onChange={setSecondId}
                            style={{ width: "100%" }}
                            disabled={options.length < 2}
                        />
                    </Col>
                </Row>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                    <Button type="primary" onClick={compare} disabled={options.length < 2}>Сразить</Button>
                    <div>
                        {winner ? <Badge count={`Победитель: ${capitalize(winner.name)}`} /> : <span>Результат: ничья</span>}
                    </div>
                </div>
            </Space>
        </Card>
    );
}
