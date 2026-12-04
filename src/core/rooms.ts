/**
 * Socle métier du musée des Réussites de l'Humanité (2006 – 2046).
 *
 * Ce module reste pur : aucune dépendance au DOM ni au rendu 3D, conformément
 * au principe TPS de séparation stricte entre logique et présentation.
 */

/** Une salle décennale du musée. */
export interface Room {
  /** Numéro de la salle, de 1 (2006) à 4 (2046). */
  readonly number: number;
  /** Première année couverte par la salle. */
  readonly firstYear: number;
  /** Dernière année couverte par la salle. */
  readonly lastYear: number;
  /** Nombre d'œuvres exposées dans la salle. */
  readonly exhibitCount: number;
}

/** Les quatre salles décennales, de 2006 à 2046. */
export const ROOMS: readonly Room[] = [
  { number: 1, firstYear: 2006, lastYear: 2016, exhibitCount: 5 },
  { number: 2, firstYear: 2017, lastYear: 2026, exhibitCount: 5 },
  { number: 3, firstYear: 2027, lastYear: 2036, exhibitCount: 5 },
  { number: 4, firstYear: 2037, lastYear: 2046, exhibitCount: 5 },
];

/** Première année du musée. */
export const FIRST_YEAR = ROOMS[0].firstYear;

/** Dernière année du musée. */
export const LAST_YEAR = ROOMS[ROOMS.length - 1].lastYear;

/**
 * La salle qui contient l'année, ou `undefined` hors de 2006 – 2046.
 */
export function roomForYear(year: number): Room | undefined {
  return ROOMS.find(
    (room) => year >= room.firstYear && year <= room.lastYear,
  );
}

/**
 * Kaizen de la mémoire : chaque œuvre stabilisée rend la salle plus nette.
 *
 * @param room salle concernée
 * @param stabilised nombre d'œuvres déjà stabilisées par le visiteur
 * @returns clarté de 0 (souvenir instable) à 1 (salle entièrement nette)
 */
export function roomClarity(room: Room, stabilised: number): number {
  if (room.exhibitCount <= 0 || stabilised <= 0) {
    return 0;
  }
  if (stabilised >= room.exhibitCount) {
    return 1;
  }
  return stabilised / room.exhibitCount;
}
