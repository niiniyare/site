import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (weight: 400 | 600) =>
  readFile(join(process.cwd(), `src/assets/fonts/inter-latin-${weight}-normal.woff`));

export default async function Image() {
  const [regular, semibold] = await Promise.all([font(400), font(600)]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg, #4338ca, #1e1b4b)", color: "white", fontFamily: "Inter" }}>
        <div style={{ fontSize: 112, fontWeight: 600 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 400, lineHeight: 1.35, marginTop: 24, maxWidth: 900, color: "#c7d2fe" }}>
          {site.tagline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
