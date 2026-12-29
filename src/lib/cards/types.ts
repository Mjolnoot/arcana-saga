export type Colour = 'green' | 'amber' | 'violet';

interface Base { title: string; description: string }
interface Illustrated extends Base { image: string }

export interface CardData {
  character: Illustrated;
  spell: Illustrated & { types: Colour; cost: string };
  artifact: Illustrated & { types: Colour; uses: number | string | null };
  potion: Illustrated & { types: Colour; uses: number | string };
  encounter: Base & { types: Colour; blankRoll: string; whiteRoll: string; goldRoll: string };
  location: Base & { types: Colour; target: string; success: string; failure: string };
}

export type CardType = keyof CardData;

/** Discriminated union: checking `kind` narrows the card's fields */
export type Card = { [K in CardType]: { id: string; kind: K } & CardData[K] }[CardType];

export interface CardFile { cards: Card[] }
