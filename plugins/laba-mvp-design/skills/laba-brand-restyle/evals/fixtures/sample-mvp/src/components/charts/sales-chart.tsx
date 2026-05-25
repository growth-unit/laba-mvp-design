"use client";

// VIOLATION L4: hardcoded chart accent hex (should be var(--accent))
// VIOLATION L4: vertical grid lines (should be vertical={false})
// VIOLATION L4: chart animation on initial render (should be isAnimationActive={false})
// VIOLATION L4: uneven X-axis tick spacing (preserveStartEnd instead of fixed interval)

import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 19 },
  { month: "Mar", value: 8 },
  { month: "Apr", value: 22 },
  { month: "May", value: 17 },
  { month: "Jun", value: 25 },
  { month: "Jul", value: 14 },
  { month: "Aug", value: 18 },
  { month: "Sep", value: 21 },
  { month: "Oct", value: 9 },
  { month: "Nov", value: 28 },
  { month: "Dec", value: 16 },
];

export function SalesChart() {
  return (
    <div style={{ width: "100%", height: 240 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid stroke="#EEEEEE" />
          <XAxis dataKey="month" interval="preserveStartEnd" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#C1FC02" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
