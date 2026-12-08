import type { Difficulty, Occasion, Placement, Style } from '../../../src/catalog/types';
import type { Ink } from '../geom';

export interface DesignStep {
  name: string;
  ink: Ink[];
}

export interface Design {
  id: string;
  name: string;
  placement: Placement;
  difficulty: Difficulty;
  styles: Style[];
  occasions: Occasion[];
  tags: string[];
  estMinutes: number;
  /** builds the progressive steps; `rand` is a PRNG seeded from the id (deterministic). */
  build: (rand: () => number) => DesignStep[];
}

export const step = (name: string, ...ink: Ink[][]): DesignStep => ({ name, ink: ink.flat() });
