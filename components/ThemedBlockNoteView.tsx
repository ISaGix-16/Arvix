"use client";

import type { ComponentProps } from "react";
import { BlockNoteView } from "@blocknote/mantine";
import { useTheme } from "next-themes";
import { arvixDarkTheme, arvixLightTheme } from "@/lib/blocknote-theme";

function ThemedView(props: ComponentProps<typeof BlockNoteView>) {
  const { resolvedTheme } = useTheme();
  return <BlockNoteView {...props} theme={resolvedTheme === "light" ? arvixLightTheme : arvixDarkTheme} />;
}

// BlockNoteView that follows the Arvix light/dark setting. Same props and generics as the original.
export const ThemedBlockNoteView = ThemedView as unknown as typeof BlockNoteView;
