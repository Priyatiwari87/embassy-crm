"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 7000 },
  { month: "Mar", revenue: 5000 },
  { month: "Apr", revenue: 9000 },
];

export default function RevenueChart() {
  return (
    <div className="card p-6 h-[350px] transition-all duration-300 hover:shadow-xl">
      <h2 className="text-xl font-semibold mb-6">
        Revenue Trend
      </h2>

      

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#8B1A1A"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}




