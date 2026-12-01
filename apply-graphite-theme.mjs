// Applies the Graphite colour theme and a light/dark toggle to Arvix.
// Run from the project root:  node apply-graphite-theme.mjs
// Safe to run twice. Commit your work first so you can review the changes with `git diff`.

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const log = [];

const abs = (p) => path.join(root, p);
const exists = (p) => fs.existsSync(abs(p));
const read = (p) => fs.readFileSync(abs(p), "utf8");
const eolOf = (s) => (s.includes("\r\n") ? "\r\n" : "\n");
const withEol = (text, eol) => text.replace(/\r?\n/g, eol);

function writeFile(p, text) {
  fs.mkdirSync(path.dirname(abs(p)), { recursive: true });
  fs.writeFileSync(abs(p), text);
}

// Edit an existing file. `fn` gets the text and returns the new text.
function edit(file, label, fn) {
  if (!exists(file)) {
    log.push(`MISSING ${file}`);
    return;
  }
  const before = read(file);
  const after = fn(before, eolOf(before));
  if (after === before) {
    log.push(`skip    ${file}: ${label} (already done, or the expected code was not found)`);
    return;
  }
  writeFile(file, after);
  log.push(`ok      ${file}: ${label}`);
}

// Create a file, or overwrite one this script owns.
function create(file, text) {
  const had = exists(file);
  const eol = had ? eolOf(read(file)) : "\n";
  const next = withEol(text, eol);
  if (had && read(file) === next) {
    log.push(`skip    ${file}: already up to date`);
    return;
  }
  writeFile(file, next);
  log.push(`${had ? "ok     " : "created"} ${file}`);
}

/* ------------------------------------------------------------------ */
/* 1. Colour tokens (app/globals.css)                                  */
/* ------------------------------------------------------------------ */

const LIGHT = `:root {
  color-scheme: light;

  /* Backgrounds */
  --background: #fafafa;
  --background-secondary: #f0f0f2;

  /* Surfaces */
  --card: #ffffff;
  --card-foreground: #131316;
  --popover: #ffffff;
  --popover-foreground: #131316;

  /* Text */
  --foreground: #131316;
  --text-secondary: #44444b;
  --text-muted: #62626b;
  --text-disabled: #9a9aa2;

  /* Brand */
  --brand: #c94f0b;
  --brand-hover: #a83d08;
  --brand-active: #7c2d12;
  --brand-subtle: #fff0e5;

  /* Primary */
  --primary: #c94f0b;
  --primary-foreground: #ffffff;

  /* Secondary */
  --secondary: #f0f0f2;
  --secondary-foreground: #2a2a30;

  /* Muted */
  --muted: #f0f0f2;
  --muted-foreground: #62626b;

  /* Accent */
  --accent: #fff0e5;
  --accent-foreground: #9a3412;

  /* Feedback */
  --destructive: #b42318;
  --success: #18794e;
  --warning: #854d0e;
  --info: #175cd3;

  /* Borders and focus */
  --border: #dcdce0;
  --input: #dcdce0;
  --ring: #c94f0b;

  /* Charts */
  --chart-1: #c94f0b;
  --chart-2: #175cd3;
  --chart-3: #18794e;
  --chart-4: #854d0e;
  --chart-5: #6941c6;

  /* Sidebar */
  --sidebar: #ffffff;
  --sidebar-foreground: #131316;
  --sidebar-primary: #c94f0b;
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: #fff0e5;
  --sidebar-accent-foreground: #9a3412;
  --sidebar-border: #e8e8ec;
  --sidebar-ring: #c94f0b;

  /* AI assistant */
  --ai-surface: #ffffff;
  --ai-user: #f0f0f2;
  --ai-assistant: #fff7ed;

  /* Canvas */
  --canvas: #ffffff;
  --canvas-grid: #e6e6ea;
  --canvas-connector: #62626b;

  /* Radius */
  --radius: 0.625rem;
}`;

const DARK = `.dark {
  color-scheme: dark;

  /* Backgrounds */
  --background: #0f0f10;
  --background-secondary: #131315;

  /* Surfaces */
  --card: #171719;
  --card-foreground: #f4f4f5;
  --popover: #1e1e21;
  --popover-foreground: #f4f4f5;

  /* Text */
  --foreground: #f4f4f5;
  --text-secondary: #c4c4ca;
  --text-muted: #a0a0a8;
  --text-disabled: #6b6b73;

  /* Brand */
  --brand: #f97316;
  --brand-hover: #ea580c;
  --brand-active: #c2410c;
  --brand-subtle: #3b2117;

  /* Primary */
  --primary: #f97316;
  --primary-foreground: #171717;

  /* Secondary */
  --secondary: #232326;
  --secondary-foreground: #f4f4f5;

  /* Muted */
  --muted: #1e1e21;
  --muted-foreground: #a0a0a8;

  /* Accent */
  --accent: #3b2117;
  --accent-foreground: #fdba74;

  /* Feedback */
  --destructive: #f87171;
  --success: #4ade80;
  --warning: #fbbf24;
  --info: #60a5fa;

  /* Borders and focus */
  --border: #2e2e33;
  --input: #36363b;
  --ring: #f97316;

  /* Charts */
  --chart-1: #f97316;
  --chart-2: #60a5fa;
  --chart-3: #4ade80;
  --chart-4: #fbbf24;
  --chart-5: #a78bfa;

  /* Sidebar */
  --sidebar: #131315;
  --sidebar-foreground: #f4f4f5;
  --sidebar-primary: #f97316;
  --sidebar-primary-foreground: #171717;
  --sidebar-accent: #232326;
  --sidebar-accent-foreground: #f4f4f5;
  --sidebar-border: #2a2a2e;
  --sidebar-ring: #f97316;

  /* AI assistant */
  --ai-surface: #171719;
  --ai-user: #232326;
  --ai-assistant: #1a1a1c;

  /* Canvas */
  --canvas: #121214;
  --canvas-grid: #2a2a2e;
  --canvas-connector: #8a8a93;
}`;

edit("app/globals.css", "Graphite colour tokens", (s, eol) => {
  let out = s;
  if (!out.includes("@clerk/ui/themes/shadcn.css")) {
    out = out.replace(
      /(@import "shadcn\/tailwind\.css";)/,
      (m) => `${m}${eol}@import "@clerk/ui/themes/shadcn.css";`,
    );
  }
  out = out.replace(/:root \{\s*color-scheme: light;[\s\S]*?\n\}/, () => withEol(LIGHT, eol));
  out = out.replace(/\.dark \{\s*color-scheme: dark;[\s\S]*?\n\}/, () => withEol(DARK, eol));
  return out;
});

/* ------------------------------------------------------------------ */
/* 2. Theme provider and Clerk (app/layout.tsx)                        */
/* ------------------------------------------------------------------ */

edit("app/layout.tsx", "ThemeProvider and Clerk shadcn theme", (s, eol) => {
  if (s.includes("ThemeProvider")) return s;
  let out = s;
  out = out.replace(
    /import \{ dark \} from "@clerk\/ui\/themes";/,
    `import { shadcn } from "@clerk/ui/themes";${eol}import { ThemeProvider } from "next-themes";`,
  );
  out = out.replace(/theme:\s*dark,\s*variables:\s*\{[^}]*\},?/, "theme: shadcn,");
  out = out.replace(/className=\{`dark /, `suppressHydrationWarning${eol}        className={\``);
  out = out.replace(
    /(<body[^>]*>)([\s\S]*?)(<\/body>)/,
    (_m, open, inner, close) =>
      `${open}${eol}          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>${inner}</ThemeProvider>${eol}        ${close}`,
  );
  return out;
});

/* ------------------------------------------------------------------ */
/* 3. New components                                                   */
/* ------------------------------------------------------------------ */

create(
  "components/ThemeToggle.tsx",
  `"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const subscribe = () => () => {};

// Switches between dark and light. The choice is saved in the browser.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // The saved theme is only known in the browser, so wait for it before choosing an icon.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = !mounted || resolvedTheme !== "light";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}>
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
`,
);

create(
  "components/ThemedBlockNoteView.tsx",
  `"use client";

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
`,
);

create(
  "components/ThemedTldraw.tsx",
  `"use client";

import type { ComponentProps } from "react";
import { Tldraw } from "tldraw";
import { useTheme } from "next-themes";

// Tldraw that follows the Arvix light/dark setting.
export function ThemedTldraw(props: ComponentProps<typeof Tldraw>) {
  const { resolvedTheme } = useTheme();
  return <Tldraw {...props} colorScheme={resolvedTheme === "light" ? "light" : "dark"} />;
}
`,
);

create(
  "lib/blocknote-theme.ts",
  `// Editor themes for the Arvix document. Graphite surfaces with the orange selection colour.

export const arvixDarkTheme = {
  colors: {
    editor: { text: "#F4F4F5", background: "#0F0F10" },
    menu: { text: "#F4F4F5", background: "#171719" },
    tooltip: { text: "#F4F4F5", background: "#232326" },
    hovered: { text: "#F4F4F5", background: "#232326" },
    selected: { text: "#FFFFFF", background: "#3A2419" },
    disabled: { text: "#6B6B73", background: "#1E1E21" },
    shadow: "rgba(0, 0, 0, 0.35)",
    border: "rgba(255, 255, 255, 0.10)",
    sideMenu: "#A0A0A8",
    highlights: {},
  },
  borderRadius: 8,
  fontFamily: "var(--font-geist-sans)",
};

export const arvixLightTheme = {
  colors: {
    editor: { text: "#131316", background: "#FAFAFA" },
    menu: { text: "#131316", background: "#FFFFFF" },
    tooltip: { text: "#FFFFFF", background: "#27272A" },
    hovered: { text: "#131316", background: "#F0F0F2" },
    selected: { text: "#7C2D12", background: "#FFF0E5" },
    disabled: { text: "#9A9AA2", background: "#F0F0F2" },
    shadow: "rgba(0, 0, 0, 0.12)",
    border: "#DCDCE0",
    sideMenu: "#62626B",
    highlights: {},
  },
  borderRadius: 8,
  fontFamily: "var(--font-geist-sans)",
};
`,
);

/* ------------------------------------------------------------------ */
/* 4. Use the themed components                                        */
/* ------------------------------------------------------------------ */

const useThemedBlockNote = (s, eol) => {
  if (!s.includes("<BlockNoteView")) return s;
  let out = s;
  out = out.replace(
    /import \{ BlockNoteView \} from "@blocknote\/mantine";/,
    `import { ThemedBlockNoteView } from "@/components/ThemedBlockNoteView";`,
  );
  out = out.replace(/import \{ arvixDarkTheme \} from "@\/lib\/blocknote-theme";\r?\n/, "");
  out = out.replace(/<BlockNoteView/g, "<ThemedBlockNoteView");
  out = out.replace(/\s+theme=\{arvixDarkTheme\}/g, "");
  return out;
};
edit("components/DocEditor.tsx", "theme-aware editor", useThemedBlockNote);
edit("components/DocViewer.tsx", "theme-aware viewer", useThemedBlockNote);

const useThemedTldraw = (s, eol) => {
  if (!/<Tldraw\b/.test(s)) return s;
  let out = s;
  out = out.replace(/<Tldraw\b/g, "<ThemedTldraw");
  out = out.replace(/\r?\n\s*colorScheme="dark"/, "");
  out = out.replace(/(\r?\n)\s*Tldraw,(?=\r?\n)/, "");
  out = out.replace(/import \{ Tldraw, /, "import { ");
  out = out.replace(
    /(import "tldraw\/tldraw\.css";)/,
    (m) => `${m}${eol}import { ThemedTldraw } from "@/components/ThemedTldraw";`,
  );
  return out;
};
edit("app/(main)/workspace/[id]/_components/CanvasEditor.tsx", "theme-aware canvas", useThemedTldraw);
edit("app/shared/[token]/_components/CanvasViewer.tsx", "theme-aware canvas viewer", useThemedTldraw);

/* ------------------------------------------------------------------ */
/* 5. Toggle button and light/dark logo                                */
/* ------------------------------------------------------------------ */

edit("components/SiteHeader.tsx", "theme toggle and light/dark logo", (s, eol) => {
  let out = s;
  if (!out.includes("ThemeToggle")) {
    out = out.replace(
      /(import \{ PlanButton \} from "@\/components\/PlanButton";)/,
      (m) => `${m}${eol}import { ThemeToggle } from "@/components/ThemeToggle";`,
    );
    out = out.replace(
      /(<div className="flex items-center gap-3">)/,
      (m) => `${m}${eol}        <ThemeToggle />`,
    );
  }
  out = out.replace(
    /<Image\s+src="\/logos\/arvix-logo-dark\.png"\s+alt="Arvix"\s+width=\{314\}\s+height=\{160\}\s+priority\s+className="h-9 w-auto"\s*\/>/,
    () =>
      withEol(
        `<Image
          src="/logos/arvix-logo-dark.png"
          alt="Arvix"
          width={314}
          height={160}
          priority
          className="hidden h-9 w-auto dark:block"
        />
        <Image
          src="/logos/arvix-logo-light.png"
          alt="Arvix"
          width={314}
          height={160}
          priority
          className="block h-9 w-auto dark:hidden"
        />`,
        eol,
      ),
  );
  return out;
});

edit("app/(main)/workspace/[id]/page.tsx", "theme toggle in workspace header", (s, eol) => {
  if (s.includes("ThemeToggle")) return s;
  let out = s;
  out = out.replace(
    /(import \{ PlanButton \} from "@\/components\/PlanButton";)/,
    (m) => `${m}${eol}import { ThemeToggle } from "@/components/ThemeToggle";`,
  );
  out = out.replace(
    /(\s*)(<PlanButton upgradeOnlyWhenOut \/>)/,
    (_m, ws, tag) => `${ws}<ThemeToggle />${ws}${tag}`,
  );
  return out;
});

/* ------------------------------------------------------------------ */
/* 6. Dark-only classes -> theme-aware classes                         */
/* ------------------------------------------------------------------ */
// border-white/10 is invisible on a light page. foreground/10 looks the same in dark mode
// and becomes a soft dark line in light mode.

function walk(dir, out = []) {
  for (const name of fs.readdirSync(abs(dir), { withFileTypes: true })) {
    const rel = path.join(dir, name.name);
    if (name.isDirectory()) walk(rel, out);
    else if (rel.endsWith(".tsx")) out.push(rel);
  }
  return out;
}

let classFiles = 0;
for (const dir of ["app", "components"]) {
  if (!exists(dir)) continue;
  for (const file of walk(dir)) {
    const before = read(file);
    const after = before.replace(/\b(border|bg|ring|text)-white\/(\d+)\b/g, "$1-foreground/$2");
    if (after !== before) {
      writeFile(file, after);
      classFiles++;
    }
  }
}
log.push(`ok      ${classFiles} file(s): white/NN classes switched to foreground/NN`);

console.log(log.join("\n"));
console.log("\nDone. Restart the dev server, then check dark and light mode.");
