export type Surface = "dark" | "light";
export type UseOn = Surface | "any";

export interface AssetFile {
	href: string;
	/** Pixel size of a PNG, or the viewBox of an SVG. */
	size: string;
}

export interface BrandAsset {
	name: string;
	note: string;
	/** The background the preview is drawn on. */
	previewOn: Surface;
	/** The backgrounds the artwork is meant for. Defaults to `previewOn`. */
	useOn?: UseOn;
	preview: string;
	svg?: AssetFile;
	png?: Array<AssetFile>;
}

export interface AssetGroup {
	id: string;
	title: string;
	description: string;
	aspect: "square" | "wide";
	assets: Array<BrandAsset>;
}

const b = "/brand/";

export const assetGroups: Array<AssetGroup> = [
	{
		id: "symbol",
		title: "Symbol",
		description:
			"The R1C2 parallel-lanes mark on its own. Use it where the name is already visible or space is tight.",
		aspect: "square",
		assets: [
			{
				name: "Symbol, white",
				note: "White on obsidian",
				previewOn: "dark",
				preview: `${b}turbo-12f-mark-dark.svg`,
				svg: { href: `${b}turbo-12f-mark-dark.svg`, size: "128 × 128" },
				png: [
					{ href: `${b}turbo-12f-mark-dark.png`, size: "512 × 512" },
					{ href: `${b}large/turbo-12f-mark-dark-2048.png`, size: "2048 × 2048" },
				],
			},
			{
				name: "Symbol, ink",
				note: "Ink on white",
				previewOn: "light",
				preview: `${b}turbo-12f-mark-light.svg`,
				svg: { href: `${b}turbo-12f-mark-light.svg`, size: "128 × 128" },
				png: [
					{ href: `${b}turbo-12f-mark-light.png`, size: "512 × 512" },
					{ href: `${b}large/turbo-12f-mark-light-2048.png`, size: "2048 × 2048" },
				],
			},
			{
				name: "Symbol, orchid",
				note: "Electric orchid on obsidian only",
				previewOn: "dark",
				preview: `${b}turbo-12f-mark-orchid.svg`,
				svg: { href: `${b}turbo-12f-mark-orchid.svg`, size: "128 × 128" },
				png: [{ href: `${b}large/turbo-12f-mark-orchid-2048.png`, size: "2048 × 2048" }],
			},
			{
				name: "Tight symbol, white",
				note: "Cropped to the mark, 2:1",
				previewOn: "dark",
				preview: `${b}turbo-12f-mark-tight-dark.svg`,
				svg: { href: `${b}turbo-12f-mark-tight-dark.svg`, size: "240 × 120" },
			},
			{
				name: "Tight symbol, ink",
				note: "Cropped to the mark, 2:1",
				previewOn: "light",
				preview: `${b}turbo-12f-mark-tight-light.svg`,
				svg: { href: `${b}turbo-12f-mark-tight-light.svg`, size: "240 × 120" },
			},
		],
	},
	{
		id: "logotype",
		title: "Logotype",
		description:
			"The symbol with the name set in Geist Sans, outlined to paths so it needs no font.",
		aspect: "wide",
		assets: [
			{
				name: "Logotype, white",
				note: "White on obsidian",
				previewOn: "dark",
				preview: `${b}turbo-12f-wordmark-dark.svg`,
				svg: { href: `${b}turbo-12f-wordmark-dark.svg`, size: "640 × 160" },
				png: [
					{ href: `${b}turbo-12f-wordmark-dark.png`, size: "1280 × 320" },
					{ href: `${b}large/turbo-12f-wordmark-dark-3840x960.png`, size: "3840 × 960" },
				],
			},
			{
				name: "Logotype, ink",
				note: "Ink on white",
				previewOn: "light",
				preview: `${b}turbo-12f-wordmark-light.svg`,
				svg: { href: `${b}turbo-12f-wordmark-light.svg`, size: "640 × 160" },
				png: [
					{ href: `${b}turbo-12f-wordmark-light.png`, size: "1280 × 320" },
					{ href: `${b}large/turbo-12f-wordmark-light-3840x960.png`, size: "3840 × 960" },
				],
			},
			{
				name: "Logotype, orchid",
				note: "Electric orchid on obsidian only",
				previewOn: "dark",
				preview: `${b}turbo-12f-wordmark-orchid-dark.svg`,
				svg: { href: `${b}turbo-12f-wordmark-orchid-dark.svg`, size: "640 × 160" },
				png: [
					{ href: `${b}large/turbo-12f-wordmark-orchid-dark-3840x960.png`, size: "3840 × 960" },
				],
			},
		],
	},
	{
		id: "icon",
		title: "App icon",
		description:
			"The symbol on a rounded square (radius 112 of 512). For app stores, launchers and avatars.",
		aspect: "square",
		assets: [
			{
				name: "App icon, dark",
				note: "White symbol on black",
				previewOn: "light",
				useOn: "any",
				preview: `${b}turbo-12f-icon-dark.svg`,
				svg: { href: `${b}turbo-12f-icon-dark.svg`, size: "512 × 512" },
				png: [
					{ href: `${b}turbo-12f-icon-dark.png`, size: "512 × 512" },
					{ href: `${b}turbo-12f-icon-dark-1024.png`, size: "1024 × 1024" },
					{ href: `${b}large/turbo-12f-icon-dark-2048.png`, size: "2048 × 2048" },
				],
			},
			{
				name: "App icon, light",
				note: "Ink symbol on white",
				previewOn: "dark",
				useOn: "any",
				preview: `${b}turbo-12f-icon-light.svg`,
				svg: { href: `${b}turbo-12f-icon-light.svg`, size: "512 × 512" },
				png: [{ href: `${b}turbo-12f-icon-light.png`, size: "512 × 512" }],
			},
			{
				name: "App icon, obsidian orchid",
				note: "Orchid symbol on obsidian",
				previewOn: "light",
				useOn: "any",
				preview: `${b}turbo-12f-icon-obsidian-orchid.svg`,
				svg: { href: `${b}turbo-12f-icon-obsidian-orchid.svg`, size: "512 × 512" },
				png: [{ href: `${b}large/turbo-12f-icon-obsidian-orchid-2048.png`, size: "2048 × 2048" }],
			},
			{
				name: "Favicon",
				note: "32px tile; also the browser tab icon of this site",
				previewOn: "light",
				useOn: "any",
				preview: `${b}favicon.svg`,
				svg: { href: `${b}favicon.svg`, size: "32 × 32" },
				png: [
					{ href: `${b}favicon-32.png`, size: "32 × 32" },
					{ href: `${b}apple-touch-icon.png`, size: "180 × 180" },
				],
			},
		],
	},
];

export interface Download {
	name: string;
	note: string;
	href: string;
	size: string;
}

export const socialCards: Array<Download> = [
	{
		name: "Social preview",
		note: "GitHub and link cards",
		href: `${b}large/turbo-12f-social-preview-1280x640.png`,
		size: "1280 × 640",
	},
	{
		name: "Social preview, 2x",
		note: "High density",
		href: `${b}large/turbo-12f-social-preview-2560x1280.png`,
		size: "2560 × 1280",
	},
	{
		name: "Social preview, minimal",
		note: "Symbol only",
		href: `${b}large/turbo-12f-social-preview-minimal-1280x640.png`,
		size: "1280 × 640",
	},
	{
		name: "Social preview, minimal 2x",
		note: "Symbol only, high density",
		href: `${b}large/turbo-12f-social-preview-minimal-2560x1280.png`,
		size: "2560 × 1280",
	},
];

export const wallpapers: Array<Download> = [
	{
		name: "Obsidian",
		note: "Desktop, 16:9",
		href: `${b}wallpapers/turbo-12f-wallpaper-obsidian-4k.png`,
		size: "3840 × 2160",
	},
	{
		name: "Lanes",
		note: "Desktop, 16:9",
		href: `${b}wallpapers/turbo-12f-wallpaper-lanes-4k.png`,
		size: "3840 × 2160",
	},
	{
		name: "Editorial",
		note: "Desktop, 16:9",
		href: `${b}wallpapers/turbo-12f-wallpaper-editorial-4k.png`,
		size: "3840 × 2160",
	},
	{
		name: "Editorial, accent",
		note: "Desktop, 16:9",
		href: `${b}wallpapers/turbo-12f-wallpaper-editorial-accent-4k.png`,
		size: "3840 × 2160",
	},
	{
		name: "Editorial, white",
		note: "Desktop, 16:9, light",
		href: `${b}wallpapers/turbo-12f-wallpaper-editorial-white-4k.png`,
		size: "3840 × 2160",
	},
	{
		name: "Ultrawide",
		note: "Desktop, 43:18",
		href: `${b}wallpapers/turbo-12f-wallpaper-ultrawide-3440x1440.png`,
		size: "3440 × 1440",
	},
	{
		name: "Mobile",
		note: "Phone, portrait",
		href: `${b}wallpapers/turbo-12f-wallpaper-mobile-1290x2796.png`,
		size: "1290 × 2796",
	},
	{
		name: "Studio",
		note: "Sculpted studio render",
		href: `${b}wallpapers/turbo-12f-wallpaper-studio.png`,
		size: "1376 × 768",
	},
];

export const kit = {
	href: `${b}turbo-12f-brand-kit.zip`,
	note: "All SVG and PNG files above, in two folders",
};
