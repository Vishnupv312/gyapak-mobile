// src/theme/color.ts
export const lightColors = {
  // Surfaces (3 levels of depth)
  background: "#FFFFFF",
  card: "#F9FAFB",
  elevatedCard: "#F3F4F6", // modals, sheets on top of cards

  // Text
  foreground: "#111827",
  muted: "#6B7280",

  // Brand
  primary: "#2563EB",

  // Semantic
  success: "#16A34A",
  destructive: "#DC2626",
  warning: "#D97706",

  // Form
  input: "#F9FAFB",
  border: "#E5E7EB",
  ring: "#2563EB",

  // Overlay
  overlay: "rgba(0,0,0,0.4)",

  // Navigation (React Navigation only)
  header: "#FFFFFF",
  headerText: "#111827",
  drawerBackground: "#FFFFFF",
  drawerActiveBackground: "#DBEAFE",
  drawerActiveText: "#2563EB",
  drawerInactiveText: "#6B7280",
};

export const darkColors = {
  // Surfaces — each step is clearly lighter than the one below
  background: "#111827", // gray-900  — page base
  card: "#1F2937", // gray-800  — cards, list items (was same as background ❌)
  elevatedCard: "#2D3A4F", // custom    — modals, sheets, popovers (was teal ❌)

  // Text
  foreground: "#F9FAFB",
  muted: "#9CA3AF",

  // Brand
  primary: "#60A5FA",

  // Semantic
  success: "#4ADE80",
  destructive: "#EF4444",
  warning: "#FB923C",

  // Form
  input: "#1F2937", // matches card so inputs feel part of the surface
  border: "#374151", // gray-700 — visible but subtle on dark backgrounds
  ring: "#60A5FA",

  // Overlay
  overlay: "rgba(0,0,0,0.6)",

  // Navigation
  header: "#111827",
  headerText: "#FFFFFF",
  drawerBackground: "#111827",
  drawerActiveBackground: "#1E3A8A",
  drawerActiveText: "#FFFFFF",
  drawerInactiveText: "#9CA3AF",
};
