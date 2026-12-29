import { readFile } from 'node:fs/promises';
import type { CardFile } from '$lib/cards/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  try {
    const file: CardFile = JSON.parse(await readFile('data/cards.json', 'utf8'));
    return { cards: file.cards };
  } catch (e) {
    // A missing file is a first run; anything else must not be silently overwritten
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return { cards: [] };
    throw e;
  }
};
