"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [

  {
    day: "Mon",
    aqi: 110,
  },

  {
    day: "Tue",
    aqi: 125,
  },

  {
    day: "Wed",
    aqi: 142,
  },

  {
    day: "Thu",
    aqi: 135,
  },

  {
    day: "Fri",
    aqi: 120,
  },

  {
    day: "Sat",
    aqi: 98,
  },

  {
    day: "Sun",
    aqi: 88,
  },

];

export default function AQIChart() {

  return (
    <div className="glass rounded-3xl p-7 hover-card h-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <div>

          <h2 className="text-3xl font-bold">
            AQI Trend
          </h2>

          <p className="text-gray-400 mt-2">
            Weekly environmental analytics
          </p>

        </div>

        <button className="bg-emerald-400/10 text-emerald-400 px-5 py-2 rounded-xl">

          Live Data
        </button>

      </div>

      {/* Chart */}
      <div className="h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#ffffff10"
            />

            <XAxis
              dataKey="day"
              stroke="#999"
            />

            <YAxis
              stroke="#999"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="aqi"
              stroke="#00ffae"
              strokeWidth={4}
              dot={{
                r: 5,
                fill: "#00ffae",
              }}
              activeDot={{
                r: 8,
              }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}