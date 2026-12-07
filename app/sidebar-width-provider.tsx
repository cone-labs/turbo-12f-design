"use client";
import { createContext, useContext, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface SidebarWidthContextValue {
	sidebarWidth: number;
	setSidebarWidth: Dispatch<SetStateAction<number>>;
}

const SidebarWidthContext = createContext<SidebarWidthContextValue | undefined>(undefined);

export function SidebarWidthProvider({ children }: { children: ReactNode }) {
	const [sidebarWidth, setSidebarWidth] = useState(0);

	return (
		<SidebarWidthContext.Provider value={{ sidebarWidth, setSidebarWidth }}>
			{children}
		</SidebarWidthContext.Provider>
	);
}

export function useSidebarWidth(): SidebarWidthContextValue {
	const context = useContext(SidebarWidthContext);

	if (!context) {
		throw new Error("useSidebarWidth must be used within SidebarWidthProvider");
	}

	return context;
}
