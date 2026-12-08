export type Placement = 'palm' | 'back_of_hand' | 'finger' | 'wrist' | 'foot';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type Style = 'arabic' | 'indian' | 'pakistani' | 'moroccan' | 'minimal';
export type Occasion = 'wedding' | 'eid' | 'diwali' | 'karva_chauth' | 'everyday';

export interface PatternMeta {
  id: string;
  name: string;
  placement: Placement;
  difficulty: Difficulty;
  styles: Style[];
  occasions: Occasion[];
  tags: string[];
  /** step names, 2–6 items, each ≤ 18 chars */
  steps: string[];
  estMinutes: number;
  featuredRank: number;
  aspect: '3:4' | '1:1';
  source: string;
  licence: string;
  addedIn: string;
}

export interface PatternArt {
  /** e.g. "0 0 300 400" */
  viewBox: string;
  /** one SVG inner-markup string per step (only that step's new strokes); stroke="currentColor", fill="none"; dots may fill="currentColor" */
  layers: string[];
}
