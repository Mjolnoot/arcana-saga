<script lang="ts">
	import * as Icons from '@lucide/svelte/icons';
	const colours = { orange: '#FA6849', purple: '#994AF8', green: '#3DE78F' };
</script>

<style>
	header {
		text-align: center;

		.header-icons {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			justify-items: center;
		}
	}	
</style>

<div class="mx-auto max-w-7xl space-y-12 px-4 py-8">

	<header class="space-y-3">
		<h1 class="h1 text-taupe-300">Arcana Saga</h1>
		<div class=header-icons>
			<Icons.Flame size={48}
				strokeWidth={1.75}
				color={colours.orange}/>
			<Icons.Sparkles size={48}
				strokeWidth={1.75}
				color={colours.purple}/>
			<Icons.Galaxy size={48}
				strokeWidth={1.75}
				color={colours.green}/>
		</div>
		<p class="text-surface-500" style="font-size: larger;">
			A cooperative fantasy hex-crawl where players pool magical dice to survive a randomized saga.
		</p>
	</header>
</div>