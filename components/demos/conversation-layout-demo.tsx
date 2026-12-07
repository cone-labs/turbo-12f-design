"use client";

import { Eye } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/cone-labs/button";

/** The conversation frame in two states: chat at 70% centred, or chat at the leading side with the observer drawer beside it. */
export function ConversationLayoutDemo() {
	const [open, setOpen] = useState(false);
	return (
		<div className="@container flex flex-col">
			<div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
				<p className="text-sm text-muted-foreground">
					Observer drawer is{" "}
					<span className="font-medium text-foreground">{open ? "open" : "closed"}</span>
				</p>
				<Button size="sm" variant="outline" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
					<Eye aria-hidden />
					{open ? "Close observer" : "Open observer"}
				</Button>
			</div>
			<div
				className={cn(
					"grid min-h-72 gap-0 p-3 motion-reduce:transition-none @4xl:transition-[grid-template-columns] @4xl:duration-250 @4xl:ease-out",
					open ? "@4xl:grid-cols-[0px_calc(100%-14rem)_14rem]" : "@4xl:grid-cols-[15%_70%_15%]",
				)}
			>
				<div className="hidden @4xl:block" aria-hidden />
				<div className="flex min-w-0 flex-col gap-2 overflow-hidden rounded-md bg-background p-3">
					<p className="self-end max-w-[70%] rounded-lg bg-muted px-3 py-1.5 text-sm">You ask</p>
					<p className="max-w-[85%] text-sm text-muted-foreground">
						The factory replies, then asks one question at a time.
					</p>
					<div className="mt-auto rounded-md border px-3 py-2 text-sm text-muted-foreground">
						Prompt bar
					</div>
				</div>
				<aside
					aria-label="Observer"
					className={cn(
						"min-w-0 overflow-hidden rounded-md border-s bg-card p-3 text-sm",
						open
							? "block"
							: "hidden @4xl:flex @4xl:items-start @4xl:justify-end @4xl:border-0 @4xl:bg-transparent @4xl:p-1",
					)}
				>
					{open ? (
						<>
							<p className="font-medium">Observer</p>
							<p className="text-muted-foreground">Sees the whole conversation and suggests.</p>
						</>
					) : (
						<span className="grid size-8 place-items-center rounded-full border bg-card">
							<Eye className="size-4" aria-hidden />
						</span>
					)}
				</aside>
			</div>
		</div>
	);
}
