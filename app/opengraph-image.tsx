import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name}, ${hero.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const serif = await readFile(join(process.cwd(), "assets/fonts/InstrumentSerif-Regular.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0d0c0b",
          backgroundImage: "radial-gradient(circle at 85% 10%, rgba(245,165,36,0.22), transparent 45%)",
          color: "#f3eee7",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#b0a89e" }}>Portfolio</div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Instrument Serif", fontSize: 108, lineHeight: 1 }}>{site.name}</div>
          <div style={{ display: "flex", fontFamily: "Instrument Serif", fontSize: 54, lineHeight: 1.15, marginTop: 24, color: "#f7b347" }}>
            {hero.role}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8d857b" }}>
          <span>Production AI agents · reliability · testing</span>
          <span>sopnavj.vercel.app</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Instrument Serif", data: serif, style: "normal", weight: 400 }] },
  );
}
