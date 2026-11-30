function channel(value: number): number {
	const v = value / 255;
	return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
	const n = Number.parseInt(hex.slice(1), 16);
	return (
		0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
	);
}

/** WCAG contrast ratio of two #rrggbb colours, rounded to one decimal. */
export function contrast(foreground: string, background: string): number {
	const a = luminance(foreground);
	const b = luminance(background);
	return Math.round(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)) * 10) / 10;
}

export function isHex(value: string): boolean {
	return /^#[0-9a-f]{6}$/i.test(value);
}
