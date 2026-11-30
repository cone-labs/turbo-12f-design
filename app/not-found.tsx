import { ArrowLeft } from "lucide-react";
import { ForesightLink as Link } from "@/components/link";
import { Button } from "@/registry/optics/button";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyTitle,
} from "@/registry/optics/empty";

export default function Custom404() {
	return (
		<main className="flex flex-col flex-1 bg-background p-6 lg:p-12">
			<Empty className="border">
				<EmptyHeader>
					<p className="font-mono text-4xl font-semibold tabular-nums text-muted-foreground">404</p>
					<EmptyTitle className="text-xl">This page does not exist</EmptyTitle>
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
