<script lang="ts">
	import * as Icons from '@lucide/svelte/icons';
	

	const colours = { orange: '#FA6849', purple: '#994AF8', green: '#3DE78F' };
</script>

<style>

	#arcana-saga {
		header {
			text-align: center;

			.header-icons {
				display: grid;	
				justify-items: center;
				width: 100%;
				grid-auto-flow: column;
			}

			.icon-ring {
				display: flex;
				align-items: center;
				justify-content: center;
				width: 64px;
				height: 64px;
				border: 3.5px solid var(--ring-colour);
				border-radius: 50%;
				box-shadow: 0 0 32px color-mix(in srgb, var(--ring-colour) 25%, transparent);
			}
		}	

		main {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: 2rem;
		}
	}
</style>

<div id="arcana-saga" class="mx-auto max-w-5xl space-y-12 px-4 py-8" >
	<header class="space-y-3" style="justify-items: center; ">
		<h1 class="h1 text-taupe-300">Arcana Saga</h1>
		<div class="header-icons max-w-2xl">
			<div class="icon-ring" style={`--ring-colour: ${colours.orange}`}>
				<Icons.Flame size={46} strokeWidth={1.75} color={colours.orange}/>
			</div>
			<div class="icon-ring" style={`--ring-colour: ${colours.purple}`}>
				<Icons.Sparkles size={42} strokeWidth={1.75} color={colours.purple}/>
			</div>
			<div class="icon-ring" style={`--ring-colour: ${colours.green}`}>
				<Icons.Galaxy size={42} strokeWidth={1.75} color={colours.green}/>
			</div>
		</div>
		<p class="text-surface-500" style="font-size: larger;"> 
			A cooperative fantasy hex-crawl where players pool magical dice to survive a randomized saga.
		</p>
	</header>
	<main>
		<div>

		</div>
		<div >

		</div>
	</main>
</div>