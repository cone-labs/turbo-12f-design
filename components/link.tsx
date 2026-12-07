"use client";

import type { ForesightRegisterOptions } from "js.foresight";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { useCallback, useState } from "react";
import useForesight from "@/hooks/use-foresight";

interface ForesightLinkProps
	extends
		Omit<ComponentProps<typeof Link>, "prefetch">,
		Omit<ForesightRegisterOptions, "element" | "callback"> {
	children: ReactNode;
}

export function ForesightLink({
	children,
	className,
	hitSlop,
	name,
	meta,
	reactivateAfter,
	unregisterOnCallback,
	ref: forwardedRef,
	...props
}: ForesightLinkProps) {
	const router = useRouter();
	const [element, setElement] = useState<HTMLAnchorElement | null>(null);

	useForesight(element, () => router.prefetch(props.href.toString()), {
		hitSlop,
		name,
		meta,
		reactivateAfter,
		unregisterOnCallback,
	});

	const mergedRef = useCallback(
		(node: HTMLAnchorElement | null) => {
			setElement(node);
			if (typeof forwardedRef === "function") {
				forwardedRef(node);
			} else if (forwardedRef) {
				(forwardedRef as { current: HTMLAnchorElement | null }).current = node;
			}
		},
		[forwardedRef],
	);

	return (
		<Link {...props} ref={mergedRef} className={className} prefetch={false}>
			{children}
		</Link>
	);
}
