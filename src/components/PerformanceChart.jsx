"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


export default function PerformanceChart({ interviews }) {

  const data = interviews
    .slice()
    .reverse()
    .map((item, index) => ({
      interview: `#${index + 1}`,
      score: item.overallScore || 0,
    }));


  if (data.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-[#181118] border border-white/10">
        <h2 className="text-lg font-semibold">
          Performance Trend
        </h2>

        <p className="text-gray-400 mt-4">
          Complete interviews to see your progress graph.
        </p>
      </div>
    );
  }


  return (
    <div className="p-6 rounded-2xl bg-[#181118] border border-white/10">

      <h2 className="text-lg font-semibold mb-6">
        Performance Trend
      </h2>


      <div className="h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid 
              strokeDasharray="3 3" 
              opacity={0.15}
            />

            <XAxis 
              dataKey="interview"
              stroke="#888"
            />

            <YAxis
              domain={[0,100]}
              stroke="#888"
            />

            <Tooltip
  contentStyle={{
    backgroundColor: "#181118",
    border: "1px solid rgba(236,72,153,0.3)",
    borderRadius: "12px",
    color: "white",
  }}
/>

            <Line
              type="monotone"
              dataKey="score"
               animationDuration={1200}
              stroke="#ec4899"
              strokeWidth={3}
              dot={{ r: 5 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}