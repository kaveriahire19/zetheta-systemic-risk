"use client";

import data from "@/data/fearGreedData.json";

export default function FearGreedGauge() {
  const value = data.today;

  let mood = "Neutral 😐";
  let color = "gray";

  if (value < 40) {
    mood = "Fear 😨";
    color = "red";
  } else if (value > 60) {
    mood = "Greed 😈";
    color = "green";
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Current Market Mood</h2>

      <div
        style={{
          fontSize: "42px",
          fontWeight: "bold",
          color,
        }}
      >
        {value}
      </div>

      <p style={{ fontSize: "20px" }}>{mood}</p>
    </div>
  );
}
