<script lang="ts">
  	import Camera from '@lucide/svelte/icons/camera';
	import HeartIcon from '@lucide/svelte/icons/heart';
	import { Accordion } from '@skeletonlabs/skeleton-svelte';
	import { slide } from 'svelte/transition';
	import { Switch } from '@skeletonlabs/skeleton-svelte';
	import { Portal, Tooltip, useTooltip } from '@skeletonlabs/skeleton-svelte';

	const id = $props.id();
	const tooltip = useTooltip({ id });
	let checked = $state(false);
</script>
<hr>
<h1 class="h1">Welcome to SvelteKit</h1><hr>
<h2 class="h2">Welcome to SvelteKit</h2><hr>
<h3 class="h3">Welcome to SvelteKit</h3><hr>
<h4 class="h4">Welcome to SvelteKit</h4><hr>
<h5 class="h5">Welcome to SvelteKit</h5><hr>
<h6 class="h6">Welcome to SvelteKit</h6><hr>

<br><br><hr><br>

<div class="bg-red-500 text-white p-4 rounded">
	<p class="text-lg">This is a SvelteKit project.</p>
</div>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
<img src="https://svelte.dev/svelte-logo-horizontal.svg" alt="Svelte logo" width="400" />
<h2 class="h2">TEST</h2>

<Camera size={48} color="red" strokeWidth={1} />

<div class="flex items-center gap-2">
	<!-- A standard badge -->
	<span class="badge preset-filled-brand">Badge</span>

	<!-- A badge + icon -->
	<span class="badge preset-filled-brand">
		<HeartIcon className="fill-current stroke-0" size={10} />
		<span>Badge</span>
	</span>

	<!-- An icon badge -->
	<span class="badge-icon preset-filled-brand">
		<HeartIcon className="fill-current stroke-0" size={10} />
	</span>

	<!-- A badge dot -->
	<span class="badge-dot preset-filled-brand"> Badge </span>
</div>

<Accordion>
	{#each ['1', '2', '3'] as item (item)}
		<Accordion.Item value="item-{item}">
			<h3>
				<Accordion.ItemTrigger>Item {item}</Accordion.ItemTrigger>
			</h3>
			<Accordion.ItemContent>
				{#snippet element(attributes)}
					{#if !attributes.hidden}
						<div {...attributes} transition:slide>Content for item {item}</div>
					{/if}
				{/snippet}
			</Accordion.ItemContent>
		</Accordion.Item>
	{/each}
</Accordion>

<Switch checked={checked} onCheckedChange={(e) => (checked = e.checked)}>
	<Switch.Control>
		<Switch.Thumb />
	</Switch.Control>
	<Switch.Label>Label</Switch.Label>
	<Switch.HiddenInput />
</Switch> <br><br><hr><br>

<button type="button" onclick={() => tooltip().setOpen(!tooltip().open)}>Trigger</button>

<Tooltip.Provider value={tooltip}>
	<Tooltip.Trigger>Anchor</Tooltip.Trigger>
	<Portal>
		<Tooltip.Positioner>
			<Tooltip.Content>Content</Tooltip.Content>
		</Tooltip.Positioner>
	</Portal>
</Tooltip.Provider>