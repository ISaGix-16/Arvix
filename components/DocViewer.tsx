"use client";

import { useCreateBlockNote } from "@blocknote/react";
import { ThemedBlockNoteView } from "@/components/ThemedBlockNoteView";
import "@blocknote/mantine/style.css";
import type { Block } from "@blocknote/core";

// Read-only doc from its saved JSON copy — used by the public shared link.
export function DocViewer({ content }: { content: Block[] | null }) {
  const editor = useCreateBlockNote({ initialContent: content?.length ? content : undefined });
  return <ThemedBlockNoteView editor={editor} editable={false} />;
}
