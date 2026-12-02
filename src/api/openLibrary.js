import { API_URL, BOOKS_FIELDS, BOOKS_LIMIT } from "@/constants";

export async function searchBooks(query) {
  const url = `${API_URL}/search.json?q=${encodeURIComponent(query)}&fields=${BOOKS_FIELDS}&limit=${BOOKS_LIMIT}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`HTTP error, status code: ${res.status}`);
  }

  const data = await res.json();
  return data.docs.map(formatBook);
}

function formatBook(book) {
  return {
    id: book.key,
    coverId: book.cover_i || null,
    title: book.title || "Unknown title",
    author: book.author_name?.join(", ") || "Unknown author",
    year: book.first_publish_year || "Unknown year",
  };
}
