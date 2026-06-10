/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { Delivery } from "@/data/deliveries";
import { getTopCriticalDelivery } from "@/utils/analytics";

type Props = {
  deliveries: Delivery[];
};

export function CriticalPopup({ deliveries }: Props) {
  const [visible, setVisible] = useState(false);

  const critical = getTopCriticalDelivery(deliveries);

  const hasCritical = !!critical;

  useEffect(() => {
    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [deliveries]);

  if (!visible) return null;

  if (!hasCritical) {
    return (
      <div className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-green-600 px-5 py-3 text-white shadow-lg">
        <p className="text-sm font-semibold">
          Sem atrasos críticos
        </p>

        <p className="text-xs opacity-90">
          Tudo dentro do prazo
        </p>
      </div>
    );
  }

  const atraso = critical.dias_reais - critical.prazo_dias;

  return (
    <div className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-red-600 px-5 py-3 text-white shadow-lg min-w-[260px]">
      <p className="text-sm font-semibold">
        #{critical.id_entrega} • Entrega crítica
      </p>

      <p className="text-xs opacity-90">
        {critical.transportadora} • {critical.regiao}
      </p>

      <p className="mt-1 text-sm font-bold">
        {atraso} dias de atraso
      </p>
    </div>
  );
}