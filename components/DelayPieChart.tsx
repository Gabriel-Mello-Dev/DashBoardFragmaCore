"use client";

import { getDelayPieData } from "@/utils/analytics";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useMemo } from "react";
import { Delivery } from "@/data/deliveries";

type Props = {
  deliveries: Delivery[];
};

const COLORS = ["#22c55e", "#ef4444"];

export function DelayPieChart({ deliveries }: Props) {
  const data = useMemo(() => {
    return getDelayPieData(deliveries);
  }, [deliveries]);

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-black">
        Entregas: Atrasadas vs No Prazo
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="status"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}