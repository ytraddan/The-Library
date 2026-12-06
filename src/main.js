import {
  getFavorites,
  saveFavorites,
  saveTheme,
  getTheme,
} from "@/utils/localStorage";
import { debounce } from "@/utils/helpers";
import { createBookCard } from "@/components/bookCard";
import { createFavoriteItem } from "@/components/favoriteItem";
import { searchBooks } from "@/api/openLibrary";
import { MIN_QUERY_LENGTH } from "@/constants";
import moonIcon from "@/assets/moon.svg";
import sunIcon from "@/assets/sun.svg";
import styles from "./style.css?inline";

//  Create <style> tag with all of the style rules so there is no css files created during build
const styleElement = document.createElement("style");
styleElement.textContent = styles;
document.head.appendChild(styleElement);

const searchInput = document.getElementById("search-input");
const authorSelect = document.getElementById("author-select");
const searchStatus = document.getElementById("search-status");
const searchResults = document.getElementById("search-results");
const favoritesList = document.getElementById("favorites-list");
const favoritesCount = document.getElementById("favorites-count");
const themeButton = document.getElementById("theme-button");
const themeIcon = document.getElementById("theme-icon");

// App state
let books = [];
let lastQuery = "";
let selectedAuthor = "";
let favorites = getFavorites();
let theme = getTheme();

function isFavorite(id) {
  return favorites.some((favorite) => favorite.id === id);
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
  let filteredBooks = books;

  if (selectedAuthor !== "") {
    filteredBooks = books.filter((book) =>
      book.authors.includes(selectedAuthor),
    );
  }
  searchResults.innerHTML = filteredBooks
    .map((book) => createBookCard(book, isFavorite(book.id)))
    .join("");
}

function renderAuthors() {
  // Clear previous options and add a default one
  authorSelect.innerHTML = "";
  const allAuthors = document.createElement("option");
  allAuthors.text = "All authors";
  allAuthors.value = "";
  authorSelect.appendChild(allAuthors);

  // Set is used to store only unique authors
  const authors = new Set();
  books.forEach((book) =>
    book.authors.forEach((author) => authors.add(author)),
  );

  authors.forEach((author) => {
    const authorOption = document.createElement("option");
    authorOption.text = author;
    authorOption.value = author;
    authorSelect.appendChild(authorOption);
  });

  authorSelect.value = selectedAuthor;
  authorSelect.disabled = authors.size === 0;
}

function renderFavorites() {
  favoritesList.innerHTML = favorites
    .map((book) => createFavoriteItem(book))
    .join("");

  const isOneItem = favorites.length === 1;
  favoritesCount.textContent = `${favorites.length} book${isOneItem ? "" : "s"} saved`;
}

function renderTheme() {
  // Apply theme using data-theme attribute on html element
  document.documentElement.dataset.theme = theme;

  if (theme === "dark") {
    themeIcon.src = sunIcon;
    themeButton.setAttribute("aria-label", "Switch to light theme");
  } else {
    themeIcon.src = moonIcon;
    themeButton.setAttribute("aria-label", "Switch to dark theme");
  }
}

async function handleInput() {
  // Clear previous results before new search
  books = [];
  selectedAuthor = "";
  renderBooks();
  renderAuthors();

  const query = searchInput.value.trim();
  lastQuery = query;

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
    const results = await searchBooks(query);

    // Ignore result of the request unless its the latest one
    if (query !== lastQuery) {
      return;
    }

    books = results;

    if (books.length === 0) {
      showSearchStatus("No books found");
      return;
    }

    showSearchStatus("");
    renderAuthors();
    renderBooks();
  } catch (e) {
    if (query !== lastQuery) {
      return;
    }
    showSearchStatus(`Something went wrong: ${e.message}`, true);
  }
}

// Attached to both results and favorites list but only runs if the favorite button was clicked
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

function handleThemeButtonClick() {
  theme = theme === "dark" ? "light" : "dark";
  saveTheme(theme);
  renderTheme();
}

function handleAuthorChange() {
  selectedAuthor = authorSelect.value;
  renderBooks();
}

// Delay the search until user stops typing
const debouncedHandleInput = debounce(handleInput, 300);

searchInput.addEventListener("input", debouncedHandleInput);
authorSelect.addEventListener("change", handleAuthorChange);
searchResults.addEventListener("click", handleFavoriteButtonClick);
favoritesList.addEventListener("click", handleFavoriteButtonClick);
themeButton.addEventListener("click", handleThemeButtonClick);

renderFavorites();
renderTheme();
