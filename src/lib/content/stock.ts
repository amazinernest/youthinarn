/**
 * Photographs from Unsplash (free to use under the Unsplash licence), used where YARN's own
 * field photos are not sharp enough for a large banner. Swap any of these for YARN photos later.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`;

export const STOCK = {
  /** A farmer tending crops in a green field */
  hero: u('1741874299706-2b8e16839aaa'),
  /** Hands holding a mound of soil, dark background */
  soil: u('1492496913980-501348b61469'),
  /** Hands planting a seedling in dark soil */
  seedling: u('1590682680695-43b964a3ae17'),
  /** A smiling woman planting with her child on her back */
  planting: u('1509100194014-d49809396daa'),
  /** A woman with a handful of grain */
  grain: u('1710149484964-d966b771c204'),
};
