import { getCoverUrl, formatAuthors } from "@/utils/helpers";
import heartFilledIcon from "@/assets/heart-red-filled.svg";

export function createFavoriteItem(book) {
  const authors = formatAuthors(book.authors);

  // If cover is missing use fallback
  const cover = book.coverId
    ? `<img
        class="favorite-item__cover"
        src="${getCoverUrl(book.coverId)}"
        alt=""
      /> `
    : `<div class="favorite-item__fallback">
        No cover
      </div>`;

  return `<li class="favorite-item">
    ${cover}
    <div class="favorite-item__info">
      <h3 class="favorite-item__title">${book.title}</h3>
      <p class="favorite-item__author">${authors}</p>
      <p class="favorite-item__year">${book.year}</p>
    </div>
    <button
      class="button button--heart"
      type="button"
      data-id="${book.id}"
      aria-label="Remove from favorites"
    >
      <img class="button__icon" src="${heartFilledIcon}" alt="" />
    </button>
  </li>`;
}
