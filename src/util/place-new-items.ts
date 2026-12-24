import type { Layout, LayoutItem } from "../types";
import { findLayoutBottom } from "./find-layout-bottom";
import { getMasonryLayout } from "./get-masonry-layout";

const hasPosition = (item: LayoutItem): boolean =>
  Number.isFinite(item.posX) && Number.isFinite(item.posY);

// Place items without a position below the others, so they do not move existing items
// Returns copies, in the same order as the given layout
export const placeNewItems = (layout: Layout, columns: number): Layout => {
  const newItems = layout.filter((item) => !hasPosition(item));

  if (!newItems.length) {
    return layout.map((item) => ({ ...item }));
  }

  const bottom = findLayoutBottom(layout.filter(hasPosition));
  const placedItems = new Map(
    getMasonryLayout(
      newItems.map((item, index) => ({ ...item, posX: index, posY: 0 })),
      columns
    ).map((item) => [item.key, item])
  );

  return layout.map((item) => {
    const placedItem = placedItems.get(item.key);
    return placedItem
      ? { ...item, posX: placedItem.posX, posY: placedItem.posY + bottom }
      : { ...item };
  });
};
