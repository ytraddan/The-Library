import { getFavorites, saveFavorites } from "@/utils/localStorage";
import { createBookCard } from "@/components/bookCard";
import { createFavoriteItem } from "@/components/favoriteItem";
import { searchBooks } from "@/api/openLibrary";
import { MIN_QUERY_LENGTH } from "@/constants";
import "@/style.css";

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchStatus = document.getElementById("search-status");
const searchResults = document.getElementById("search-results");
const favoritesList = document.getElementById("favorites-list");
const favoritesCount = document.getElementById("favorites-count");
const favoritesStatus = document.getElementById("favorites-status");

let books = [];
let favorites = getFavorites();

function isFavorite(id) {
  return favorites.some((favorite) => favorite.id === id);
}

function showFavoritesStatus(text) {
  favoritesStatus.textContent = text;
}

function showSearchStatus(text, isError = false) {
  searchStatus.textContent = text;

  if (isError) {
    searchStatus.classList.add("error");
  } else {
    searchStatus.classList.remove("error");
  }
}

function renderBooks() {
  searchResults.innerHTML = books
    .map((book) => createBookCard(book, isFavorite(book.id)))
    .join("");
}

function renderFavorites() {
  if (favorites.length === 0) {
    showFavoritesStatus("No favorites yet");
  } else {
    showFavoritesStatus("");
  }

  favoritesList.innerHTML = favorites
    .map((book) => createFavoriteItem(book))
    .join("");

  const isOneItem = favorites.length === 1;
  favoritesCount.textContent = `${favorites.length} book${isOneItem ? "" : "s"} saved`;
}

async function handleSearch(event) {
  event.preventDefault();

  books = [];
  renderBooks();

  const query = searchInput.value.trim();

  if (query === "") {
    showSearchStatus("Please enter search query", true);
    return;
  }

  if (query.length < MIN_QUERY_LENGTH) {
    showSearchStatus(
      `Search query must be at least ${MIN_QUERY_LENGTH} characters long`,
      true,
    );
    return;
  }

  try {
    showSearchStatus("Loading...");
    books = await searchBooks(query);

    if (books.length === 0) {
      showSearchStatus("No books found");
      return;
    }

    showSearchStatus("");
    renderBooks();
  } catch (e) {
    showSearchStatus(`Network error: ${e.message}`, true);
  }
}

function handleFavoriteButtonClick(e) {
  const button = e.target.closest(".button--heart");

  if (!button) {
    return;
  }

  const id = button.dataset.id;

  if (isFavorite(id)) {
    favorites = favorites.filter((favorite) => favorite.id !== id);
  } else {
    const book = books.find((book) => book.id === id);
    favorites.push(book);
  }

  saveFavorites(favorites);
  renderFavorites();
  renderBooks();
}

searchForm.addEventListener("submit", handleSearch);
searchResults.addEventListener("click", handleFavoriteButtonClick);
favoritesList.addEventListener("click", handleFavoriteButtonClick);

renderFavorites();
