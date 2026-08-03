"use client";

import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";
import { TrendingUp, MoreHorizontal } from "lucide-react";

const data = [
  { day: "M", hours: 4 },
  { day: "T", hours: 6 },
  { day: "W", hours: 5 },
  { day: "T", hours: 8 },
  { day: "F", hours: 6 },
  { day: "S", hours: 10 },
  { day: "S", hours: 9 },
  { day: "X", hours: 90 },
];

export default function ActivityCard() {
  return (
    <section className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[24px] p-6 shadow-lg shadow-black/20 h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">
            Activity
          </h3>
          <p className="text-zinc-400 text-sm">
            Hours spent learning
          </p>
        </div>

        <MoreHorizontal className="w-5 h-5 text-zinc-500" />
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#71717a", fontSize: 12 }}
            />

            <Tooltip
              contentStyle={{
                background: "#050807",
                border: "1px solid #00d084",
                borderRadius: "12px",
                color: "white",
              }}
            />

            <Line
            type="linear"
            dataKey="hours"
            stroke="#00d084"
            strokeWidth={3}
            dot={{
                r: 5,
                fill: "#00d084",
                strokeWidth: 0,
            }}
            isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#00d084]/10 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-[#00d084]" />
          </div>

          <div>
            <p className="text-3xl font-bold text-white">
              12.5h
            </p>
            <p className="text-sm text-zinc-400">
              This week
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-[#00d084]">
            +15%
          </p>
          <p className="text-sm text-zinc-400">
            vs last week
          </p>
        </div>
      </div>
    </section>
  );
}