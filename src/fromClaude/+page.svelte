<script lang="ts">
  import { untrack } from 'svelte';
  import CardEditor from '$lib/cards/CardEditor.svelte';
  import { cardTypes, createCard } from '$lib/cards/schema';
  import type { Card, CardType } from '$lib/cards/types';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const initial = untrack(() => data.cards);
  let cards = $state<Card[]>(structuredClone(initial));
  let saved = $state(JSON.stringify(initial));
  let saving = $state(false);
  let error = $state('');

  const current = $derived(JSON.stringify(cards));
  const dirty = $derived(current !== saved);

  function add(kind: CardType) {
    cards.unshift(createCard(kind));
  }

  function remove(id: string) {
    if (confirm('Delete this card?')) cards = cards.filter((c) => c.id !== id);
  }

  async function save() {
    const snapshot = current; // edits made during the request stay unsaved
    saving = true;
    error = '';
    try {
      const res = await fetch('/api/cards', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: `{"cards":${snapshot}}`
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      saved = snapshot;
    } catch (e) {
      error = `Couldn't save: ${e instanceof Error ? e.message : e}. Try again.`;
    } finally {
      saving = false;
    }
  }
</script>

<svelte:window onbeforeunload={(e) => { if (dirty) e.preventDefault(); }} />

<main class="mx-auto max-w-5xl space-y-4 p-4 pb-24">
  <h1 class="h2">Card editor</h1>

  <nav class="flex flex-wrap gap-2" aria-label="Add a card">
    {#each cardTypes as kind (kind)}
      <button type="button" class="btn preset-tonal-primary" onclick={() => add(kind)}>Add {kind}</button>
    {/each}
  </nav>

  <div class="grid items-start gap-4 md:grid-cols-2">
    {#each cards as card, i (card.id)}
      <CardEditor bind:card={cards[i]} onremove={() => remove(card.id)} />
    {:else}
      <p>No cards yet. Add one above.</p>
    {/each}
  </div>
</main>

{#if dirty}
  <div class="fixed right-4 bottom-4 flex items-center gap-3">
    {#if error}<p role="alert" class="preset-filled-error-500 rounded p-2">{error}</p>{/if}
    <button type="button" class="btn preset-filled-primary-500" onclick={save} disabled={saving}>
      {saving ? 'Saving…' : 'Save changes'}
    </button>
  </div>
{/if}
