"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/optics/button";

type View = "simple" | "detailed";

const views: { id: View; label: string }[] = [
	{ id: "simple", label: "Simple" },
	{ id: "detailed", label: "Detailed" },
];

const checks = [
	{ name: "Tests", result: "Passed", took: "2m 41s", detail: "212 tests, 0 skipped" },
	{ name: "Types", result: "Passed", took: "0m 38s", detail: "No errors" },
	{
		name: "Accessibility",
		result: "Passed",
		took: "1m 05s",
		detail: "Contrast AA in dark and light",
	},
];

/** One screen, two depths. The same facts; Detailed adds the ones only a builder needs. */
export function SimpleDetailedDemo() {
	const [view, setView] = useState<View>("simple");
	const detailed = view === "detailed";

	return (
		<div className="flex flex-col">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3">
				<p className="font-semibold">Release 12</p>
				<div role="group" aria-label="View" className="inline-flex rounded-lg border p-0.5">
					{views.map((v) => (
						<Button
							key={v.id}
							size="sm"
							variant={view === v.id ? "selected" : "ghost"}
							aria-pressed={view === v.id}
							onClick={() => setView(v.id)}
							className="h-7"
						>
							{v.label}
						</Button>
					))}
				</div>
			</div>
			<div className="flex flex-col gap-4 px-5 py-4">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<div>
						<p className="font-medium">Ready for your sign-off</p>
						<p className="text-sm text-muted-foreground">All 3 checks passed.</p>
					</div>
					<Button>Sign off</Button>
				</div>
				<ul className={cn("flex flex-col divide-y border-y", !detailed && "hidden")}>
					{checks.map((c) => (
						<li
							key={c.name}
							className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[8rem_5rem_1fr_auto] sm:items-baseline"
						>
							<span className="font-medium">{c.name}</span>
							<span className="text-success">{c.result}</span>
							<span className="text-sm text-muted-foreground">{c.detail}</span>
							<span className="font-mono text-sm tabular-nums text-muted-foreground">{c.took}</span>
						</li>
					))}
				</ul>
				{!detailed && (
					<p className="text-sm text-muted-foreground">
						Switch to Detailed to see each check, how long it took and the commit.
					</p>
				)}
				{detailed && (
					<p className="font-mono text-sm tabular-nums text-muted-foreground">
						commit a3f9c1e · lane 2 · 4m 24s
					</p>
				)}
			</div>
		</div>
	);
}
