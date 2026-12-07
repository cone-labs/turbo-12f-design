import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { ForesightLink as Link } from "@/components/link";
import { Button } from "@/registry/cone-labs/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader } from "@/registry/cone-labs/empty";

export const metadata: Metadata = { title: "Page not found" };

export default function Custom404() {
	return (
		<main id="main" tabIndex={-1} className="flex flex-col flex-1 bg-background p-6 lg:p-12">
			<Empty className="border">
				<EmptyHeader>
					<p className="font-mono text-4xl font-semibold tabular-nums text-muted-foreground">404</p>
					<h1 data-slot="empty-title" className="text-xl font-medium tracking-tight">
						This page does not exist
					</h1>
					<EmptyDescription>
						It may have moved. Go back to the start and pick it from the sidebar.
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent>
					<Button
						nativeButton={false}
						render={
							<Link href="/">
								<ArrowLeft aria-hidden />
								Back to the start
							</Link>
						}
					/>
				</EmptyContent>
			</Empty>
		</main>
	);
}
