"use client";

import { getCriticalDeliveries } from "@/utils/analytics";
import { Delivery } from "@/data/deliveries";

type Props = {
  deliveries: Delivery[];
};

export function DeliveriesTable({ deliveries }: Props) {
  const data = getCriticalDeliveries(deliveries);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-black">
        Entregas Atrasadas
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Entrega
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Transportadora
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Região
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Dias de Atraso
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Prioridade
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((delivery) => {
              const priority =
                delivery.dias_atraso >= 5
                  ? "Alta"
                  : delivery.dias_atraso >= 3
                  ? "Média"
                  : "Baixa";

              const priorityClass =
                delivery.dias_atraso >= 5
                  ? "bg-red-100 text-red-700"
                  : delivery.dias_atraso >= 3
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-700";

              return (
                <tr
                  key={delivery.id_entrega}
                  className="border-b border-gray-100"
                >
                  <td className="px-4 py-4 text-black">
                    {delivery.id_entrega}
                  </td>

                  <td className="px-4 py-4 text-black">
                    {delivery.transportadora}
                  </td>

                  <td className="px-4 py-4 text-black">
                    {delivery.regiao}
                  </td>

                  <td className="px-4 py-4 font-semibold text-black">
                    {delivery.dias_atraso}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityClass}`}
                    >
                      {priority}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}