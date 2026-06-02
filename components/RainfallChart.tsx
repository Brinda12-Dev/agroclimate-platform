"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useLanguage } from "@/lib/LanguageContext";

const rainfallData = [
  { month: "Jan", rainfall: 120 },
  { month: "Feb", rainfall: 180 },
  { month: "Mar", rainfall: 250 },
  { month: "Apr", rainfall: 310 },
  { month: "May", rainfall: 280 },
  { month: "Jun", rainfall: 220 },
];

export default function RainfallChart() {
  const { t, language } = useLanguage();

  const data =
    language === "fr"
      ? [
          { month: "Jan", rainfall: 120 },
          { month: "Fév", rainfall: 180 },
          { month: "Mar", rainfall: 250 },
          { month: "Avr", rainfall: 310 },
          { month: "Mai", rainfall: 280 },
          { month: "Juin", rainfall: 220 },
        ]
      : rainfallData;

  return (
    <div className="bg-white rounded-xl shadow p-6 h-[450px]">
      <h2 className="text-xl font-semibold mb-4">
        {t.trendTitle}
      </h2>

      <div className="h-[340px]">
        <ResponsiveContainer
  width="100%"
  height={300}
>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="rainfall"
              stroke="#1565C0"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}