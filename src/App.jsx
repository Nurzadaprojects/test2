import React, { useRef, useMemo, useState, useEffect } from "react";
import { Row, Col, Card, message } from "antd";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import PokemonCard from "./components/PokemonCard";
import CollectionCard from "./components/CollectionCard";
import Arena from "./components/Arena";
import { usePokemonsInfinite } from "./hooks/usePokemonsInfinite";

export default function App() {
    const queryClient = new QueryClient();
    return (
        <QueryClientProvider client={queryClient}>
            <div style={{ padding: 16, maxWidth: 1200, margin: "0 auto" }}>
                <h1 style={{ textAlign: "center" }}>Ловим покемонов и дерёмся на арене</h1>
                <Main />
            </div>
        </QueryClientProvider>
    );
}

function Main() {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = usePokemonsInfinite();
    const loadMoreRef = useRef(null);
    const [detailedCache, setDetailedCache] = useState({});

    useEffect(() => {
        const el = loadMoreRef.current;
        if (!el) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            });
        });
        obs.observe(el);
        return () => obs.disconnect();
    }, [loadMoreRef.current, hasNextPage, isFetchingNextPage]);

    const flattened = useMemo(() => {
        if (!data) return [];
        return data.pages.flatMap((p) => p.results || []);
    }, [data]);

    return (
        <Row gutter={16}>
            <Col xs={24} lg={14}>
                <Card title="Список покемонов" style={{ marginBottom: 16 }}>
                    {status === "loading" && <div>Загрузка...</div>}
                    {status === "error" && <div>Ошибка загрузки покемонов</div>}

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
                        {flattened.map((item) => (
                            <PokemonCard key={item.name} short={item} detailedCache={detailedCache} setDetailedCache={setDetailedCache} />
                        ))}
                    </div>

                    <div ref={loadMoreRef} style={{ padding: 12, textAlign: "center" }}>
                        {isFetchingNextPage ? "Загружаю ещё..." : hasNextPage ? "Прокрутите ниже для загрузки" : "Больше покемонов нет"}
                    </div>
                </Card>
            </Col>

            <Col xs={24} lg={10}>
                <CollectionCard />
                <Arena />
            </Col>
        </Row>
    );
}
