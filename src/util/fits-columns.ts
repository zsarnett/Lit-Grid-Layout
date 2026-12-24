import type { Layout } from "../types";

// Check if every item of the layout is within the given amount of columns
export const fitsColumns = (layout: Layout, columns: number): boolean =>
  layout.every((item) => item.posX + item.width <= columns);
