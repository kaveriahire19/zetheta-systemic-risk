"use client";

import data from "@/data/oilShockData.json";

export default function OilShockDashboard() {
  return (
    <div style={container}>
      <h2 style={title}>🛢️ Oil Shock Racing Dashboard</h2>

      {/* Oil Price Card */}
      <div style={card}>
        <h3>Oil Price Shock</h3>
        <p style={price}>
          ${data.oilPriceBefore} →{" "}
          <span style={{ color: "#ff4d4d" }}>
            ${data.oilPriceAfter}
          </span>
        </p>
      </div>

      {/* Inflation Card */}
      <div style={card}>
        <h3>📈 Inflation Impact</h3>
        <p style={inflation}>
          +{data.inflationImpact}%
        </p>
      </div>

      {/* Sector Impact */}
      <div style={card}>
        <h3>🏭 Sector Rotation Impact</h3>

        {data.sectors.map((sector, index) => (
          <div
            key={index}
            style={{
              ...sectorRow,
              background:
                sector.impact > 0 ? "#e6fffa" : "#ffe6e6"
            }}
          >
            <span>{sector.name}</span>
            <span
              style={{
                color: sector.impact > 0 ? "green" : "red",
                fontWeight: "bold"
              }}
            >
              {sector.impact}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const container = {
  background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  padding: "30px",
  borderRadius: "16px",
  color: "white",
  maxWidth: "700px",
  margin: "auto"
};

const title = {
  textAlign: "center",
  marginBottom: "25px"
};

const card = {
  background: "#ffffff",
  color: "#000",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "20px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
};

const price = {
  fontSize: "22px",
  fontWeight: "bold"
};

const inflation = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#ff4d4d"
};

const sectorRow = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px",
  borderRadius: "8px",
  marginTop: "8px"
};
