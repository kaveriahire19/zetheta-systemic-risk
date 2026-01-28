import FearGreedGauge from "@/components/FearGreedGauge";
import FearGreedChart from "@/components/FearGreedChart";

export default function FearGreedPage() {
  return (
    <main style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
        Crypto Fear & Greed Meter
      </h1>

      <FearGreedGauge />
      <FearGreedChart />
    </main>
  );
}
