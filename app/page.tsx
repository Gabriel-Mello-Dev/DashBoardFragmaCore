"use client";

import {
  RegionChart,
  CarrierChart,
  CriticalDeliveriesRanking,
  KpiCards,
  DeliveriesTable,
  Filters,
  DelayPieChart,
  CriticalPopup,
} from "@/components/index";
import Header from "@/components/Header";
import { useState } from "react";
import { deliveries } from "@/data/deliveries";

export default function Home() {
  const [region, setRegion] = useState("");
  const [carrier, setCarrier] = useState("");

  const filteredDeliveries = deliveries.filter((delivery) => {
    const regionMatch = !region || delivery.regiao === region;

    const carrierMatch = !carrier || delivery.transportadora === carrier;

    return regionMatch && carrierMatch;
  });

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-black">
      <Header />
      <CriticalPopup deliveries={filteredDeliveries} />
      <div className="mx-auto max-w-7xl space-y-6 p-6">
        {/* KPIs */}
        <Filters
          deliveries={deliveries}
          region={region}
          carrier={carrier}
          onRegionChange={setRegion}
          onCarrierChange={setCarrier}
        />
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KpiCards deliveries={filteredDeliveries} />
        </section>

        {/* Gráficos */}

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <CarrierChart deliveries={filteredDeliveries} />
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <RegionChart deliveries={filteredDeliveries} />
            </div>{" "}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <CriticalDeliveriesRanking deliveries={filteredDeliveries} />
            </div>{" "}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <DelayPieChart deliveries={filteredDeliveries} />
            </div>{" "}
          </div>
        </section>

        {/* Tabela */}

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <DeliveriesTable deliveries={filteredDeliveries} />{" "}
        </section>
      </div>
    </main>
  );
}
