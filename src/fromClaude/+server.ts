import { mkdir, rename, writeFile } from 'node:fs/promises';
import { error, json } from '@sveltejs/kit';
import type { CardFile } from '$lib/cards/types';
import type { RequestHandler } from './$types';

export const PUT: RequestHandler = async ({ request }) => {
  const body = (await request.json()) as CardFile;
  if (!Array.isArray(body?.cards)) error(400, 'Expected { cards: [] }');

  // Write to a temp file then rename, so a crash can't leave half a JSON file
  await mkdir('data', { recursive: true });
  await writeFile('data/cards.tmp.json', JSON.stringify(body, null, 2));
  await rename('data/cards.tmp.json', 'data/cards.json');
  return json({ ok: true });
};
