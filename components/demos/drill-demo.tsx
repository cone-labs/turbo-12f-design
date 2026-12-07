"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Panel = {
	id: string;
	title: string;
	rows: Array<{ label: string; to?: string }>;
	parent?: string;
};

const panels: Record<string, Panel> = {
	root: {
		id: "root",
		title: "Project",
		rows: [
			{ label: "Overview" },
			{ label: "Conversations", to: "conversations" },
			{ label: "Settings", to: "settings" },
		],
	},
	conversations: {
		id: "conversations",
		title: "Conversations",
		parent: "root",
		rows: [{ label: "Current conversation", to: "conversation" }, { label: "All conversations" }],
	},
	conversation: {
		id: "conversation",
		title: "Current conversation",
		parent: "conversations",
		rows: [{ label: "Chat" }, { label: "Overview" }, { label: "Evidence", to: "evidence" }],
	},
	evidence: {
		id: "evidence",
		title: "Evidence",
		parent: "conversation",
		rows: [{ label: "Checks" }, { label: "Preview" }, { label: "Sign-off" }],
	},
	settings: {
		id: "settings",
		title: "Settings",
		parent: "root",
		rows: [{ label: "Members" }, { label: "Connections" }],
	},
};

const depth: Record<string, number> = {
	root: 0,
	conversations: 1,
	settings: 1,
	conversation: 2,
	evidence: 3,
};

/** The sidebar's drill-in: a row with a caret opens its own panel in place of the list; Back returns one step. */
export function DrillDemo() {
	const [path, setPath] = useState<Array<string>>(["root"]);
	/** Panels kept mounted so Back can slide out before the deeper one is removed. */
	const [shown, setShown] = useState<Array<string>>(["root"]);
	const [active, setActive] = useState("Overview");
	const current = path.at(-1) ?? "root";
	const level = path.length - 1;
	const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
	/** The row to refocus after Back; null until the first move so the initial render keeps focus. */
	const focusTarget = useRef<string | null>(null);

	// The pressed button goes inert with its panel, so hand focus to the panel now in view.
	useEffect(() => {
		const target = focusTarget.current;
		if (target === null) {
			return;
		}
		const panel = panelRefs.current[current];
		const button =
			(target && panel?.querySelector<HTMLElement>(`[data-to="${target}"]`)) ||
			panel?.querySelector<HTMLElement>("button");
		button?.focus();
	}, [current]);

	return (
		<div className="grid min-h-[17rem] md:grid-cols-[16rem_1fr]">
			<div className="relative overflow-hidden border-b bg-sidebar md:border-b-0 md:border-e">
				<div
					className="flex h-full motion-reduce:transition-none transition-transform spring-spatial-default [transform:translateX(calc(-1*var(--drill-x)))] rtl:[transform:translateX(var(--drill-x))]"
					style={{
						width: `${shown.length * 100}%`,
						["--drill-x" as string]: `${(level * 100) / shown.length}%`,
					}}
					onTransitionEnd={(e) => {
						if (e.target === e.currentTarget) {
							setShown(path);
						}
					}}
				>
					{shown.map((id) => {
						const panel = panels[id];
						return (
							<div
								key={id}
								ref={(el) => {
									panelRefs.current[id] = el;
								}}
								className="flex flex-col gap-1 p-2"
								style={{ width: `${100 / shown.length}%` }}
								aria-hidden={id !== current}
								inert={id !== current}
							>
								{panel.parent ? (
									<button
										type="button"
										onClick={() => {
											focusTarget.current = current;
											setPath((p) => p.slice(0, -1));
										}}
										className="flex min-h-9 items-center gap-2 rounded-md px-2.5 text-sm text-muted-foreground outline-none hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"
									>
										<ChevronLeft className="size-4 rtl:rotate-180" aria-hidden />
										Back
										<span className="sr-only">to {panels[panel.parent].title}</span>
									</button>
								) : (
									<div className="h-9" aria-hidden />
								)}
								<p className="px-2.5 pb-1 text-sm font-semibold">{panel.title}</p>
								{panel.rows.map((row) => {
									const here = !row.to && active === `${panel.id}:${row.label}`;
									return (
										<button
											type="button"
											key={row.label}
											data-active={here || undefined}
											data-to={row.to}
											onClick={() => {
												if (row.to) {
													focusTarget.current = "";
													const next = [...path, row.to];
													setPath(next);
													setShown(next);
												} else {
													setActive(`${panel.id}:${row.label}`);
												}
											}}
											className={cn(
												"relative flex min-h-9 items-center gap-2.5 rounded-md px-2.5 text-start text-sm outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring",
												here
													? "bg-sidebar-accent font-medium"
													: "text-muted-foreground hover:text-foreground",
											)}
										>
											{here && (
												<span
													className="absolute inset-y-2 inset-s-0 w-0.5 rounded-full bg-sidebar-primary"
													aria-hidden
												/>
											)}
											<span className="flex-1">{row.label}</span>
											{row.to && (
												<ChevronRight className="size-3.5 shrink-0 rtl:rotate-180" aria-hidden />
											)}
										</button>
									);
								})}
							</div>
						);
					})}
				</div>
			</div>
			<div className="flex flex-col justify-center gap-1 p-6">
				<p className="text-sm text-muted-foreground">You are in</p>
				<p className="text-24 font-semibold">{panels[current].title}</p>
				<p className="text-sm text-muted-foreground">
					Depth <span className="font-mono tabular-nums">{depth[current]}</span>. The panel slides
					toward the trailing edge when you go deeper and back when you return.
				</p>
			</div>
		</div>
	);
}
