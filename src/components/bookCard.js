import { getCoverUrl, formatAuthors } from "@/utils/helpers";
import heartIcon from "@/assets/heart.svg";
import heartFilledIcon from "@/assets/heart-red-filled.svg";

export function createBookCard(book, isFavorite) {
  const icon = isFavorite ? heartFilledIcon : heartIcon;
  const authors = formatAuthors(book.authors);

  // If cover is missing use fallback
  const cover = book.coverId
    ? `<img
        class="card__cover"
        src="${getCoverUrl(book.coverId)}"
        alt=""
      /> `
    : `<div class="card__fallback">
        No cover
      </div>`;

  return `<li class="card">
    ${cover}
    <div class="card__info">
      <h3 class="card__title">${book.title}</h3>
      <p class="card__author">${authors}</p>
      <p class="card__year">${book.year}</p>
    </div>
    <button
      class="button button--heart"
      type="button"
      data-id="${book.id}"
      aria-label="${isFavorite ? "Remove from" : "Add to"} favorites"
    >
      <img class="button__icon" src="${icon}" alt="" />
    </button>
  </li>`;
}
