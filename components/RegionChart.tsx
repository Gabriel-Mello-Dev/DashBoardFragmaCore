"use client";

import { getRegionDelays } from "@/utils/analytics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useMemo } from "react";
import { Delivery } from "@/data/deliveries";

type RegionChartProps = {
  deliveries: Delivery[];
};

export function RegionChart({ deliveries }: RegionChartProps) {
  const data = useMemo(() => {
    return getRegionDelays(deliveries);
  }, [deliveries]);

  const maxAtrasos = useMemo(() => {
    return Math.max(...data.map(d => d.atrasos), 1);
  }, [data]);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-black">
        Atrasos por Região
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="regiao" tick={{ fill: "#000" }} />
          <YAxis tick={{ fill: "#000" }} />

          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
            }}
          />

          <Bar dataKey="atrasos">
            {data.map((_, index) => {
              const intensidade = data[index].atrasos / maxAtrasos;

              const red = 255;
              const green = Math.floor(200 - intensidade * 180);
              const blue = Math.floor(200 - intensidade * 180);

              return (
                <Cell
                  key={`cell-${index}`}
                  fill={`rgb(${red}, ${green}, ${blue})`}
                />
              );
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}