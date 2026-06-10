"use client";

import { Delivery } from "@/data/deliveries";
import { getCriticalDeliveries } from "@/utils/analytics";

type CriticalDeliveriesRankingProps = {
  deliveries: Delivery[];
};

export function CriticalDeliveriesRanking({
  deliveries,
}: CriticalDeliveriesRankingProps) {
  const criticalDeliveries =
    getCriticalDeliveries(deliveries);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-black">
        Ranking de Entregas Críticas
      </h2>

      <div className="space-y-3">
        {criticalDeliveries.map(
          (delivery, index) => {
            const severityClass =
              delivery.dias_atraso >= 5
                ? "border-red-300 bg-red-50"
                : delivery.dias_atraso >= 3
                  ? "border-yellow-300 bg-yellow-50"
                  : "border-green-300 bg-green-50";

            return (
              <div
                key={delivery.id_entrega}
                className={`rounded-xl border p-4 ${severityClass}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-black">
                      #{index + 1} • Entrega{" "}
                      {delivery.id_entrega}
                    </p>

                    <p className="text-sm text-gray-600">
                      {delivery.transportadora} •{" "}
                      {delivery.regiao}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-black">
                      {delivery.dias_atraso}
                    </p>

                    <p className="text-sm text-gray-600">
                      dias de atraso
                    </p>
                  </div>
                </div>
              </div>
            );
          },
        )}
      </div>
    </div>
  );
}