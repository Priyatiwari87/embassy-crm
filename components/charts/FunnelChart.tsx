"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, LabelList } from "recharts";

export default function FunnelChart({ data }: { data: { stage: string; value: number }[] }) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical">
          <XAxis type="number" hide />
          <Tooltip />
          <Bar dataKey="value" fill="#8B1A1A" radius={[6, 6, 6, 6]}>
            <LabelList dataKey="stage" position="insideLeft" style={{ fill: "#fff" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}





