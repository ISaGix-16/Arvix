// Editor themes for the Arvix document. Graphite surfaces with the orange selection colour.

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
