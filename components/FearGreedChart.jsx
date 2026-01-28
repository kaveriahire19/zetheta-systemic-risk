"use client";

import data from "@/data/fearGreedData.json";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function FearGreedChart() {
  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Weekly Sentiment Trend</h2>

      <LineChart width={500} height={300} data={data.history}>
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#8884d8" />
      </LineChart>
    </div>
  );
}
