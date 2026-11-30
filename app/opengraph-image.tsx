import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { TURBO_MARK_PATH } from "@/components/brand-mark";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = {
	width: 1200,
	height: 630,
};

export const contentType = "image/png";

export default async function Image() {
	const geist = await readFile(
		join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf"),
	);
	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				height: "100%",
				width: "100%",
				padding: 72,
				background: "#0c0c0c",
				color: "#ffffff",
				borderBottom: "20px solid #543554",
				fontFamily: "Geist",
				fontWeight: 600,
			}}
		>
			<svg viewBox="0 0 240 120" width={160} height={80}>
				<path fill="#ff96ff" d={TURBO_MARK_PATH} />
			</svg>
			<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
				<div style={{ fontSize: 96, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
					{site.name}
				</div>
				<div style={{ fontSize: 34, color: "#c2c2c2", maxWidth: 880 }}>
					Patterns and brand of the Cloud Software Factory
				</div>
			</div>
		</div>,
		{
			...size,
			fonts: [{ name: "Geist", data: geist, weight: 600, style: "normal" }],
		},
	);
}
