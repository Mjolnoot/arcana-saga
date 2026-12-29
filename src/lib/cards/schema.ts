import type { Card, CardData, CardType } from './types';

export interface Field<K extends string = string> {
  key: K;
  label: string;
  control: 'text' | 'textarea' | 'colour' | 'uses';
}
export interface Section<K extends string = string> { heading: string; fields: Field<K>[] }

type Schema = { [T in CardType]: Section<keyof CardData[T] & string>[] };

const title = { key: 'title', label: 'Title', control: 'text' } as const;
const image = { key: 'image', label: 'Image file path', control: 'text' } as const;
const description = { key: 'description', label: 'Description', control: 'textarea' } as const;
const colour = { key: 'types', label: 'Colour', control: 'colour' } as const;
const uses = { key: 'uses', label: 'Uses', control: 'uses' } as const;

export const schema: Schema = {
  character: [{ heading: 'Identity', fields: [title, image, description] }],
  spell: [
    { heading: 'Identity', fields: [title, image, description] },
    { heading: 'Casting', fields: [colour, { key: 'cost', label: 'Cost', control: 'text' }] }
  ],
  artifact: [
    { heading: 'Identity', fields: [title, image, description] },
    { heading: 'Usage', fields: [colour, uses] }
  ],
  potion: [
    { heading: 'Identity', fields: [title, image, description] },
    { heading: 'Usage', fields: [colour, uses] }
  ],
  encounter: [
    { heading: 'Identity', fields: [title, description, colour] },
    { heading: 'Roll outcomes', fields: [
      { key: 'blankRoll', label: 'Blank roll', control: 'textarea' },
      { key: 'whiteRoll', label: 'White roll', control: 'textarea' },
      { key: 'goldRoll', label: 'Gold roll', control: 'textarea' }
    ] }
  ],
  location: [
    { heading: 'Identity', fields: [title, description, colour] },
    { heading: 'Challenge', fields: [
      { key: 'target', label: 'Target', control: 'text' },
      { key: 'success', label: 'Success', control: 'textarea' },
      { key: 'failure', label: 'Failure', control: 'textarea' }
    ] }
  ]
};

export const cardTypes = Object.keys(schema) as CardType[];

export function createCard(kind: CardType): Card {
  const values: Record<string, unknown> = {};
  for (const { fields } of schema[kind]) {
    for (const f of fields) {
      values[f.key] = f.control === 'colour' ? 'green'
        : f.control === 'uses' && kind === 'artifact' ? null : '';
    }
  }
  return { id: crypto.randomUUID(), kind, ...values } as unknown as Card;
}
