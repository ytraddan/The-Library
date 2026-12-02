import { COVERS_URL } from "@/constants";

export function getCoverUrl(id) {
  return `${COVERS_URL}/${id}.jpg`;
}
