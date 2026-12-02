import { FAVORITES_KEY } from "@/constants";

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
