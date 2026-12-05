import { COVERS_URL } from "@/constants";

export function getCoverUrl(id) {
  return `${COVERS_URL}/${id}.jpg`;
}

export function formatAuthors(authors) {
  return authors.join(", ") || "Unknown author";
}

export function debounce(callback, delay) {
  let timerId;

  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => callback(...args), delay);
  };
}
