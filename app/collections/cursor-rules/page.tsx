import type { Metadata } from "next";
import { CursorRulesContent } from "./content";

export const metadata: Metadata = { title: "Cursor rules and MCPs" };

export default function Page() {
	return <CursorRulesContent />;
}
