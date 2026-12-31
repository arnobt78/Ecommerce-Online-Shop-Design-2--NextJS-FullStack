export type ProductFilter = "brands" | "flavors" | "strength" | "sort";

export function parseInitialFilter(
  value?: string
): ProductFilter | undefined {
  if (
    value === "brands" ||
    value === "flavors" ||
    value === "strength" ||
    value === "sort"
  ) {
    return value;
  }
  return undefined;
}
