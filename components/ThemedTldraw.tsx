"use client";

import type { ComponentProps } from "react";
import { Tldraw } from "tldraw";
import { useTheme } from "next-themes";

// Tldraw that follows the Arvix light/dark setting.
export function ThemedTldraw(props: ComponentProps<typeof Tldraw>) {
  const { resolvedTheme } = useTheme();
  return <Tldraw {...props} colorScheme={resolvedTheme === "light" ? "light" : "dark"} />;
}
