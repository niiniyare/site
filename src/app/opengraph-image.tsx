import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [manrope, icon] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/fonts/manrope-700.ttf")),
    readFile(join(process.cwd(), "public/brand/icon-512.png")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "linear-gradient(135deg, #0a2347, #041029)",
          color: "white",
          fontFamily: "Manrope",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${icon.toString("base64")}`} width={88} height={88} style={{ marginBottom: 32 }} />
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: "-0.02em" }}>{site.name}</div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontStyle: "italic",
            lineHeight: 1.35,
            marginTop: 20,
            maxWidth: 900,
            color: "#7fb0ff",
          }}
        >
          {site.tagline}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Manrope", data: manrope, weight: 700, style: "normal" }],
    },
  );
}
