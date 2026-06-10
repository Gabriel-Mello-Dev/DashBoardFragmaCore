"use client";

import {
  getDelayedDeliveries,
  getDelayPercentage,
  getMostCriticalRegion,
  getTotalDeliveries,
} from "@/utils/analytics";
import { Delivery } from "@/data/deliveries";

type Props = {
  deliveries: Delivery[];
};

export function KpiCards({ deliveries }: Props) {
  const totalDeliveries = getTotalDeliveries(deliveries);
  const delayedDeliveries = getDelayedDeliveries(deliveries);
  const delayPercentage = getDelayPercentage(deliveries);
  const mostCriticalRegion = getMostCriticalRegion(deliveries);

  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total de Entregas</p>
        <h2 className="mt-2 text-3xl font-bold text-black">
          {totalDeliveries}
        </h2>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Entregas Atrasadas</p>
        <h2 className="mt-2 text-3xl font-bold text-red-500">
          {delayedDeliveries}
        </h2>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Taxa de Atraso</p>
        <h2 className="mt-2 text-3xl font-bold text-orange-500">
          {delayPercentage}%
        </h2>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Região Mais Crítica</p>
        <h2 className="mt-2 text-3xl font-bold text-blue-500">
          {mostCriticalRegion}
        </h2>
      </div>
    </>
  );
}