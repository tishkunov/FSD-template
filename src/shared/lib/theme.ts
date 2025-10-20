import { Theme, ThemeColors } from "../types/theme";

export const lightTheme: ThemeColors = {
  primary: "#343c6a",
  secondary: "#718ebf",
  background: "#fafafa",
  surface: "#ffffff",
  text: "#343c6a",
  textSecondary: "#718ebf",
  border: "#e5e7eb",
  shadow: "rgba(44, 62, 80, 0.07)",
  success: "#10b981",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#3b82f6",
};

export const darkTheme: ThemeColors = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  background: "#0f172a",
  surface: "#1e293b",
  text: "#f1f5f9",
  textSecondary: "#94a3b8",
  border: "#334155",
  shadow: "rgba(0, 0, 0, 0.3)",
  success: "#22c55e",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#3b82f6",
};

export const getThemeColors = (theme: Theme): ThemeColors => {
  return theme === "light" ? lightTheme : darkTheme;
};

export const applyTheme = (theme: Theme) => {
  const colors = getThemeColors(theme);
  const root = document.documentElement;

  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });

  // Сохраняем тему в localStorage
  localStorage.setItem("theme", theme);

  // Добавляем класс для темной темы
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};

export const getStoredTheme = (): Theme => {
  const stored = localStorage.getItem("theme") as Theme;
  return stored || "light";
};

export const getSystemTheme = (): Theme => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};
