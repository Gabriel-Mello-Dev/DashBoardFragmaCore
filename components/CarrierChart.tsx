"use client";

import { Delivery } from "@/data/deliveries";
import { getCarrierDelays } from "@/utils/analytics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type CarrierChartProps = {
  deliveries: Delivery[];
};

export  function CarrierChart({
  deliveries,
}: CarrierChartProps) {
  const data = getCarrierDelays(deliveries);

  const maxAtrasos = Math.max(
    ...data.map((item) => item.atrasos),
    1,
  );

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-black">
        Atrasos por Transportadora
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis
            dataKey="transportadora"
            tick={{ fill: "#000" }}
          />

          <YAxis tick={{ fill: "#000" }} />

          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
            }}
          />

          <Bar dataKey="atrasos">
            {data.map((item, index) => {
              const intensidade =
                item.atrasos / maxAtrasos;

              const red = 255;
              const green = Math.floor(
                200 - intensidade * 180,
              );
              const blue = Math.floor(
                200 - intensidade * 180,
              );

              return (
                <Cell
                  key={index}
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