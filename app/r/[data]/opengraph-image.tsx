import { ImageResponse } from "next/og";
import { analyse } from "../../../lib/engine";
import { decode } from "../../../lib/share";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ data: string }> }) {
  const lines = decode((await params).data) ?? [];
  const yearly = lines.map(analyse).reduce((s, r) => s + (r.before - r.after) * 12, 0);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f172a", color: "white", fontSize: 64 }}>
      {`Estimated savings: $${Math.round(yearly)} a year`}
    </div>, size);
}
