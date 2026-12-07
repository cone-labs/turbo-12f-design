import type { Metadata } from "next";
import { McpServerContent } from "./content";

export const metadata: Metadata = { title: "Connect an MCP server" };

export default function Page() {
	return <McpServerContent />;
}
