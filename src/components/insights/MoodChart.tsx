"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface MoodChartProps {
  data: { date: string; heaviness: number }[];
}

export function MoodChart({ data }: MoodChartProps) {
  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-warm-gray text-sm">
        Chưa đủ dữ liệu để hiển thị biểu đồ
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--warm-gray-light)" opacity={0.5} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "var(--warm-gray)" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          domain={[0, 10]}
          tick={{ fontSize: 11, fill: "var(--warm-gray)" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--cream)",
            border: "1px solid var(--warm-gray-light)",
            borderRadius: "8px",
            fontSize: "13px",
          }}
          labelFormatter={(v) => `Ngày ${v}`}
          formatter={(value) => [`${value}/10`, "Mức nặng nề"]}
        />
        <Line
          type="monotone"
          dataKey="heaviness"
          stroke="var(--sage)"
          strokeWidth={2}
          dot={{ fill: "var(--sage)", r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
