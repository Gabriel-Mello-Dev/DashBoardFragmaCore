"use client";

import { getCarriers, getRegions } from "@/utils/analytics";
import { Delivery } from "@/data/deliveries";

type Props = {
  deliveries: Delivery[];
  region: string;
  carrier: string;
  onRegionChange: (value: string) => void;
  onCarrierChange: (value: string) => void;
};

export function Filters({
  deliveries,
  region,
  carrier,
  onRegionChange,
  onCarrierChange,
}: Props) {
  const regions = getRegions(deliveries);

  const carriers = getCarriers(deliveries);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:flex-row">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">
          Região
        </label>

        <select
          value={region}
          onChange={(e) => onRegionChange(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2"
        >
          <option value="">Todas</option>

          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">
          Transportadora
        </label>

        <select
          value={carrier}
          onChange={(e) => onCarrierChange(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2"
        >
          <option value="">Todas</option>

          {carriers.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}