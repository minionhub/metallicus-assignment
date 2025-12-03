"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { APYChartDataPoint } from "../types";

interface APYChartProps {
  data: APYChartDataPoint[];
}

export default function APYChart({ data }: APYChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[400px] sm:h-[500px]">
        <p className="text-gray-500 dark:text-gray-400">No APY data available</p>
      </div>
    );
  }

  const formattedData = data.map((item) => ({
    ...item,
    date: new Date(item.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    depositApy: Number((item.depositApy * 100).toFixed(2)), // Convert to percentage
    borrowApy: Number((item.borrowApy * 100).toFixed(2)), // Convert to percentage
  }));

  return (
    <div className="w-full h-[400px] sm:h-[500px] p-2 sm:p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={formattedData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
          <XAxis
            dataKey="date"
            className="text-gray-600 dark:text-gray-400"
            tick={{ fill: "currentColor" }}
          />
          <YAxis
            className="text-gray-600 dark:text-gray-400"
            tick={{ fill: "currentColor" }}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--background)",
              border: "1px solid var(--foreground)",
              borderRadius: "8px",
            }}
            formatter={(value: number, name: string) => [
              `${value}%`,
              name === "depositApy" ? "Deposit APY" : "Borrow APY",
            ]}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="depositApy"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: "#3b82f6", r: 4 }}
            activeDot={{ r: 6 }}
            name="Deposit APY"
            animationDuration={750}
          />
          <Line
            type="monotone"
            dataKey="borrowApy"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: "#10b981", r: 4 }}
            activeDot={{ r: 6 }}
            name="Borrow APY"
            animationDuration={750}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

