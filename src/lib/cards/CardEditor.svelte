<script lang="ts">
  import { schema } from './schema';
  import type { Card } from './types';

  let { card = $bindable(), onremove }: { card: Card; onremove: () => void } = $props();

  const values = $derived(card as unknown as Record<string, string | number | null>);
  const colours = { green: '#2f855a', amber: '#b7791f', violet: '#6b46c1' };
  const accent = $derived('types' in card ? colours[card.types] : 'currentColor');

  function set(key: string, raw: string) {
    values[key] = raw;
  }

  function setUses(raw: string) {
    if (raw === '' && card.kind === 'artifact') values.uses = null;
    // Only store a number if it round-trips exactly, so "1." or "007" stay as typed
    else values.uses = raw !== '' && String(Number(raw)) === raw ? Number(raw) : raw;
  }
</script>

<article class="card preset-outlined-surface-200-800 space-y-4 p-4" style="border-top: 6px solid {accent}">
  <header class="flex items-center justify-between gap-2">
    <h2 class="h4">{card.title || `Untitled ${card.kind}`}</h2>
    <button type="button" class="btn btn-sm preset-tonal-error" onclick={onremove}>Delete</button>
  </header>

  {#each schema[card.kind] as section (section.heading)}
    <fieldset class="space-y-3">
      <legend class="font-bold">{section.heading}</legend>
      {#each section.fields as field (field.key)}
        <label class="label">
          <span class="label-text">{field.label}</span>
          {#if field.control === 'textarea'}
            <textarea class="textarea" rows="3" value={values[field.key]}
              oninput={(e) => set(field.key, e.currentTarget.value)}></textarea>
          {:else if field.control === 'colour'}
            <select class="select" value={values[field.key]}
              onchange={(e) => set(field.key, e.currentTarget.value)}>
              {#each Object.keys(colours) as c (c)}<option value={c}>{c}</option>{/each}
            </select>
          {:else if field.control === 'uses'}
            <input class="input" type="text" value={values.uses ?? ''} placeholder="Number or text"
              oninput={(e) => setUses(e.currentTarget.value)} />
          {:else}
            <input class="input" type="text" value={values[field.key]}
              oninput={(e) => set(field.key, e.currentTarget.value)} />
          {/if}
        </label>
      {/each}
    </fieldset>
  {/each}
</article>
