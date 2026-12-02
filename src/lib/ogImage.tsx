import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

/**
 * The shared social card. Its colours are fixed: it does not follow the
 * visitor's theme (one of the few places literal colours are allowed).
 */
export async function ogImage({ title, subtitle, label }: { title: string; subtitle: string; label?: string }) {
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
        <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${icon.toString("base64")}`} width={88} height={88} />
          {label && (
            <div style={{ display: "flex", marginLeft: 28, fontSize: 30, color: "#c3cfe2" }}>
              {site.name} · {label}
            </div>
          )}
        </div>
        <div style={{ display: "flex", fontSize: label ? 76 : 104, lineHeight: 1.1, letterSpacing: "-0.02em", maxWidth: 1020 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 38, fontStyle: "italic", lineHeight: 1.35, marginTop: 24, maxWidth: 980, color: "#7fb0ff" }}>
          {subtitle}
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Manrope", data: manrope, weight: 700, style: "normal" }] },
  );
}
