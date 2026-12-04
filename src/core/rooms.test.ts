import { describe, expect, it } from 'vitest';

import {
  FIRST_YEAR,
  LAST_YEAR,
  ROOMS,
  roomClarity,
  roomForYear,
} from './rooms';

describe('ROOMS', () => {
  it('couvre 2006 – 2046 sans trou ni chevauchement', () => {
    expect(FIRST_YEAR).toBe(2006);
    expect(LAST_YEAR).toBe(2046);

    ROOMS.forEach((room, index) => {
      expect(room.firstYear).toBeLessThanOrEqual(room.lastYear);
      if (index > 0) {
        expect(room.firstYear).toBe(ROOMS[index - 1].lastYear + 1);
      }
    });
  });

  it('expose cinq œuvres dans chacune des quatre salles', () => {
    expect(ROOMS.map((room) => room.exhibitCount)).toEqual([5, 5, 5, 5]);
  });
});

describe('roomForYear', () => {
  it.each([
    [2006, 1],
    [2010, 1],
    [2016, 1],
    [2017, 2],
    [2026, 2],
    [2027, 3],
    [2036, 3],
    [2037, 4],
    [2046, 4],
  ])('place l’année %i dans la salle %i', (year, number) => {
    expect(roomForYear(year)?.number).toBe(number);
  });

  it.each([2005, 2047, Number.NaN])(
    'ne place pas l’année hors période (%s)',
    (year) => {
      expect(roomForYear(year)).toBeUndefined();
    },
  );
});

describe('roomClarity', () => {
  const room = ROOMS[0];

  it('reste instable sans œuvre stabilisée', () => {
    expect(roomClarity(room, 0)).toBe(0);
    expect(roomClarity(room, -2)).toBe(0);
  });

  it('progresse de 20 % par œuvre stabilisée', () => {
    expect(roomClarity(room, 1)).toBe(0.2);
    expect(roomClarity(room, 2)).toBe(0.4);
    expect(roomClarity(room, 4)).toBe(0.8);
  });

  it('plafonne à une salle entièrement nette', () => {
    expect(roomClarity(room, 5)).toBe(1);
    expect(roomClarity(room, 12)).toBe(1);
  });

  it('reste stable pour une salle sans œuvre', () => {
    expect(roomClarity({ ...room, exhibitCount: 0 }, 3)).toBe(0);
  });
});
