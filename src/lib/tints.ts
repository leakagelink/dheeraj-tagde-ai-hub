// Icon tile colour classes, cycled by position so neighbouring tiles differ.
const TILES = ["tile-1", "tile-2", "tile-3", "tile-4", "tile-5", "tile-6"] as const;

export function tile(index: number): string {
  return TILES[index % TILES.length] ?? "tile-1";
}
