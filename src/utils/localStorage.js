import { FAVORITES_KEY, THEME_KEY } from "@/constants";

export function getFavorites() {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

export function saveFavorites(books) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(books));
}

export function getTheme() {
  // If there is no saved theme use system one
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    return savedTheme || systemTheme;
  } catch (e) {
    return systemTheme;
  }
}

export function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}
