import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { type AssetGroup, type BrandAsset, type UseOn } from "@/lib/brand-assets";
import { Button } from "@/registry/optics/button";

const useOnLabel: Record<UseOn, string> = {
	dark: "Dark backgrounds",
	light: "Light backgrounds",
	any: "Either: it carries its own tile",
};

function Preview({ asset, wide }: { asset: BrandAsset; wide: boolean }) {
	return (
		<div
			className={cn(
				"flex items-center justify-center rounded-lg border",
				wide ? "h-24 w-full sm:w-64" : "h-24 w-24",
				asset.previewOn === "dark" ? "dark bg-background" : "bg-white",
			)}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={asset.preview}
				alt=""
				className={cn("object-contain", wide ? "h-12 w-auto max-w-[85%]" : "size-14")}
			/>
		</div>
	);
}

function DownloadLink({
	href,
	label,
	size,
	assetName,
}: {
	href: string;
	label: string;
	size: string;
	assetName: string;
}) {
	return (
		<Button
			variant="outline"
			size="sm"
			nativeButton={false}
			render={
				<a href={href} download>
					<Download aria-hidden />
					{label}
					<span className="font-mono tabular-nums text-muted-foreground">{size}</span>
					<span className="sr-only">, {assetName}</span>
				</a>
			}
		/>
	);
}

/** Rows of: artwork, what it is, which backgrounds it is for, and its SVG and PNG downloads with sizes. */
export function AssetTable({ group }: { group: AssetGroup }) {
	const wide = group.aspect === "wide";
	return (
		<ul className="flex flex-col divide-y border-y">
			{group.assets.map((asset) => (
				<li
					key={asset.name}
					className="grid gap-x-6 gap-y-3 py-4 lg:grid-cols-[auto_minmax(0,12rem)_minmax(0,11rem)_1fr] lg:items-center"
				>
					<Preview asset={asset} wide={wide} />
					<div className="min-w-0">
						<p className="font-medium">{asset.name}</p>
						<p className="text-sm text-muted-foreground text-pretty">{asset.note}</p>
					</div>
					<div className="text-sm">
						<p className="text-muted-foreground">Use on</p>
						<p className="text-pretty">{useOnLabel[asset.useOn ?? asset.previewOn]}</p>
					</div>
					<div className="flex flex-wrap items-center gap-2">
						{asset.svg && (
							<DownloadLink
								href={asset.svg.href}
								label="SVG"
								size={asset.svg.size}
								assetName={asset.name}
							/>
						)}
						{asset.png?.map((png) => (
							<DownloadLink
								key={png.href}
								href={png.href}
								label="PNG"
								size={png.size}
								assetName={asset.name}
							/>
						))}
					</div>
				</li>
			))}
		</ul>
	);
}
