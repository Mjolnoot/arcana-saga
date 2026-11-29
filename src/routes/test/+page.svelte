<script lang="ts">
	import WandSparkles from '@lucide/svelte/icons/wand-sparkles';
	import Sparkles from '@lucide/svelte/icons/sparkles';
	import Stars from '@lucide/svelte/icons/stars';
	import Star from '@lucide/svelte/icons/star';
	import Moon from '@lucide/svelte/icons/moon';
	import Sun from '@lucide/svelte/icons/sun';
	import SunMoon from '@lucide/svelte/icons/sun-moon';
	import Orbit from '@lucide/svelte/icons/orbit';
	import Atom from '@lucide/svelte/icons/atom';
	import InfinityIcon from '@lucide/svelte/icons/infinity';
	import Aperture from '@lucide/svelte/icons/aperture';
	import Circle from '@lucide/svelte/icons/circle';
	import CircleDot from '@lucide/svelte/icons/circle-dot';
	import CircleDashed from '@lucide/svelte/icons/circle-dashed';
	import CircleDotDashed from '@lucide/svelte/icons/circle-dot-dashed';
	import Hexagon from '@lucide/svelte/icons/hexagon';
	import Pentagon from '@lucide/svelte/icons/pentagon';
	import Octagon from '@lucide/svelte/icons/octagon';
	import Triangle from '@lucide/svelte/icons/triangle';
	import Diamond from '@lucide/svelte/icons/diamond';
	import Gem from '@lucide/svelte/icons/gem';
	import Badge from '@lucide/svelte/icons/badge';
	import Shapes from '@lucide/svelte/icons/shapes';
	import Component from '@lucide/svelte/icons/component';
	import Scan from '@lucide/svelte/icons/scan';
	import ScanLine from '@lucide/svelte/icons/scan-line';
	import Focus from '@lucide/svelte/icons/focus';
	import Crosshair from '@lucide/svelte/icons/crosshair';
	import Target from '@lucide/svelte/icons/target';
	import Telescope from '@lucide/svelte/icons/telescope';
	import Eye from '@lucide/svelte/icons/eye';
	import Flame from '@lucide/svelte/icons/flame';
	import FlameKindling from '@lucide/svelte/icons/flame-kindling';

	import Sword from '@lucide/svelte/icons/sword';
	import Swords from '@lucide/svelte/icons/swords';
	import Shield from '@lucide/svelte/icons/shield';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import ShieldPlus from '@lucide/svelte/icons/shield-plus';
	import Axe from '@lucide/svelte/icons/axe';
	import Hammer from '@lucide/svelte/icons/hammer';
	import Pickaxe from '@lucide/svelte/icons/pickaxe';
	import BowArrow from '@lucide/svelte/icons/bow-arrow';
	// import Dagger from '@lucide/svelte/icons/dagger';
	import Skull from '@lucide/svelte/icons/skull';
	import Ghost from '@lucide/svelte/icons/ghost';
	import Crown from '@lucide/svelte/icons/crown';
	import Castle from '@lucide/svelte/icons/castle';
	// import Landmark from '@lucide/svelte/icons/landmark';
	// import Scroll from '@lucide/svelte/icons/scroll';
	// import ScrollText from '@lucide/svelte/icons/scroll-text';
	// import Book from '@lucide/svelte/icons/book';
	// import BookOpen from '@lucide/svelte/icons/book-open';
	// import BookOpenText from '@lucide/svelte/icons/book-open-text';
	// import Library from '@lucide/svelte/icons/library';
	import Map from '@lucide/svelte/icons/map';
	import MapPinned from '@lucide/svelte/icons/map-pinned';
	import MapPin from '@lucide/svelte/icons/map-pin';
	import Compass from '@lucide/svelte/icons/compass';
	import Milestone from '@lucide/svelte/icons/milestone';
	import Flag from '@lucide/svelte/icons/flag';
	import Tent from '@lucide/svelte/icons/tent';
	import Backpack from '@lucide/svelte/icons/backpack';
	import Key from '@lucide/svelte/icons/key';
	import KeyRound from '@lucide/svelte/icons/key-round';
	import Lock from '@lucide/svelte/icons/lock';
	import Unlock from '@lucide/svelte/icons/unlock';
	import DoorOpen from '@lucide/svelte/icons/door-open';
	// import Stairs from '@lucide/svelte/icons/stairs';
	import Mountain from '@lucide/svelte/icons/mountain';
	import MountainSnow from '@lucide/svelte/icons/mountain-snow';
	import Route from '@lucide/svelte/icons/route';
	import Footprints from '@lucide/svelte/icons/footprints';

	import User from '@lucide/svelte/icons/user';
	import Users from '@lucide/svelte/icons/users';
	import Accessibility from '@lucide/svelte/icons/accessibility';
	import PersonStanding from '@lucide/svelte/icons/person-standing';
	import Hand from '@lucide/svelte/icons/hand';
	import HandHelping from '@lucide/svelte/icons/hand-helping';
	import HandFist from '@lucide/svelte/icons/hand-fist';
	import Brain from '@lucide/svelte/icons/brain';
	import Heart from '@lucide/svelte/icons/heart';

	import FlaskConical from '@lucide/svelte/icons/flask-conical';
	import TestTube from '@lucide/svelte/icons/test-tube';
	import Beaker from '@lucide/svelte/icons/beaker';
	import Pipette from '@lucide/svelte/icons/pipette';
	import Droplet from '@lucide/svelte/icons/droplet';
	import Droplets from '@lucide/svelte/icons/droplets';
	import Coins from '@lucide/svelte/icons/coins';
	import Package from '@lucide/svelte/icons/package';
	import Boxes from '@lucide/svelte/icons/boxes';
	import Box from '@lucide/svelte/icons/box';
	import Archive from '@lucide/svelte/icons/archive';
	import Leaf from '@lucide/svelte/icons/leaf';
	import Sprout from '@lucide/svelte/icons/sprout';
	import Flower from '@lucide/svelte/icons/flower';
	import Flower2 from '@lucide/svelte/icons/flower-2';
	import Wheat from '@lucide/svelte/icons/wheat';
	// import Mushroom from '@lucide/svelte/icons/mushroom';

	import Waves from '@lucide/svelte/icons/waves';
	import Snowflake from '@lucide/svelte/icons/snowflake';
	import Cloud from '@lucide/svelte/icons/cloud';
	import CloudRain from '@lucide/svelte/icons/cloud-rain';
	import CloudSnow from '@lucide/svelte/icons/cloud-snow';
	// import Ice from '@lucide/svelte/icons/ice';
	import Wind from '@lucide/svelte/icons/wind';
	import Tornado from '@lucide/svelte/icons/tornado';
	import TreePine from '@lucide/svelte/icons/tree-pine';
	import Trees from '@lucide/svelte/icons/trees';
	import Clover from '@lucide/svelte/icons/clover';
	import Fish from '@lucide/svelte/icons/fish';
	import Bug from '@lucide/svelte/icons/bug';
	import Bird from '@lucide/svelte/icons/bird';
	import Rabbit from '@lucide/svelte/icons/rabbit';
	import PawPrint from '@lucide/svelte/icons/paw-print';

	import Trophy from '@lucide/svelte/icons/trophy';
	import Medal from '@lucide/svelte/icons/medal';
	import Award from '@lucide/svelte/icons/award';
	import Dice1 from '@lucide/svelte/icons/dice-1';
	import Dice2 from '@lucide/svelte/icons/dice-2';
	import Dice3 from '@lucide/svelte/icons/dice-3';
	import Dice4 from '@lucide/svelte/icons/dice-4';
	import Dice5 from '@lucide/svelte/icons/dice-5';
	import Dice6 from '@lucide/svelte/icons/dice-6';
	import Dice from '@lucide/svelte/icons/dices';
	import Gamepad2 from '@lucide/svelte/icons/gamepad-2';
	import Puzzle from '@lucide/svelte/icons/puzzle';
	// import PuzzlePiece from '@lucide/svelte/icons/puzzle-piece';
	// import PlayingCard from '@lucide/svelte/icons/playing-card';
	import Spade from '@lucide/svelte/icons/spade';
	import Club from '@lucide/svelte/icons/club';
	import Timer from '@lucide/svelte/icons/timer';
	import Hourglass from '@lucide/svelte/icons/hourglass';
	import Shuffle from '@lucide/svelte/icons/shuffle';
	import Repeat from '@lucide/svelte/icons/repeat';
	import Layers from '@lucide/svelte/icons/layers';
	import Layers2 from '@lucide/svelte/icons/layers-2';

	const colours = {
		red: '#FA6849',
		blue: '#994AF8',
		green: '#3DE78F'
	};

	type IconItem = {
		name: string;
		component: any;
		color: string;
	};

	type IconSection = {
		title: string;
		description: string;
		icons: IconItem[];
	};

	const magic: IconItem[] = [
		{ name: 'Wand Sparkles', component: WandSparkles, color: colours.red },
		{ name: 'Sparkles', component: Sparkles, color: colours.blue },
		{ name: 'Stars', component: Stars, color: colours.blue },
		{ name: 'Star', component: Star, color: colours.red },
		{ name: 'Moon', component: Moon, color: colours.blue },
		{ name: 'Sun', component: Sun, color: colours.red },
		{ name: 'Sun Moon', component: SunMoon, color: colours.green },
		{ name: 'Orbit', component: Orbit, color: colours.blue },
		{ name: 'Atom', component: Atom, color: colours.green },
		{ name: 'Infinity', component: InfinityIcon, color: colours.blue },
		{ name: 'Aperture', component: Aperture, color: colours.red },
		{ name: 'Eye', component: Eye, color: colours.blue },
		{ name: 'Flame', component: Flame, color: colours.red },
		{ name: 'Flame Kindling', component: FlameKindling, color: colours.red },
		{ name: 'Focus', component: Focus, color: colours.green },
		{ name: 'Crosshair', component: Crosshair, color: colours.red },
		{ name: 'Target', component: Target, color: colours.red },
		{ name: 'Telescope', component: Telescope, color: colours.blue }
	];

	const geometry: IconItem[] = [
		{ name: 'Circle', component: Circle, color: colours.red },
		{ name: 'Circle Dot', component: CircleDot, color: colours.blue },
		{ name: 'Circle Dashed', component: CircleDashed, color: colours.green },
		{ name: 'Circle Dot Dashed', component: CircleDotDashed, color: colours.red },
		{ name: 'Triangle', component: Triangle, color: colours.red },
		{ name: 'Diamond', component: Diamond, color: colours.blue },
		{ name: 'Gem', component: Gem, color: colours.green },
		{ name: 'Hexagon', component: Hexagon, color: colours.green },
		{ name: 'Pentagon', component: Pentagon, color: colours.red },
		{ name: 'Octagon', component: Octagon, color: colours.blue },
		{ name: 'Badge', component: Badge, color: colours.green },
		{ name: 'Shapes', component: Shapes, color: colours.blue },
		{ name: 'Component', component: Component, color: colours.green },
		{ name: 'Scan', component: Scan, color: colours.blue },
		{ name: 'Scan Line', component: ScanLine, color: colours.red }
	];

	const adventure: IconItem[] = [
		{ name: 'Compass', component: Compass, color: colours.green },
		{ name: 'Map', component: Map, color: colours.green },
		{ name: 'Map Pinned', component: MapPinned, color: colours.red },
		{ name: 'Map Pin', component: MapPin, color: colours.red },
		{ name: 'Route', component: Route, color: colours.blue },
		{ name: 'Milestone', component: Milestone, color: colours.green },
		{ name: 'Flag', component: Flag, color: colours.red },
		{ name: 'Footprints', component: Footprints, color: colours.green },
		{ name: 'Mountain', component: Mountain, color: colours.green },
		{ name: 'Mountain Snow', component: MountainSnow, color: colours.blue },
		{ name: 'Castle', component: Castle, color: colours.red },
		{ name: 'Tent', component: Tent, color: colours.green },
		{ name: 'Backpack', component: Backpack, color: colours.blue },
		{ name: 'Key', component: Key, color: colours.red },
		{ name: 'Key Round', component: KeyRound, color: colours.red },
		{ name: 'Door Open', component: DoorOpen, color: colours.blue },
		// { name: 'Stairs', component: Stairs, color: colours.green },
		{ name: 'Lock', component: Lock, color: colours.red },
		{ name: 'Unlock', component: Unlock, color: colours.green }
	];

	const combat: IconItem[] = [
		{ name: 'Sword', component: Sword, color: colours.red },
		{ name: 'Swords', component: Swords, color: colours.red },
		{ name: 'Shield', component: Shield, color: colours.blue },
		{ name: 'Shield Check', component: ShieldCheck, color: colours.green },
		{ name: 'Shield Plus', component: ShieldPlus, color: colours.blue },
		{ name: 'Axe', component: Axe, color: colours.red },
		{ name: 'Hammer', component: Hammer, color: colours.red },
		{ name: 'Pickaxe', component: Pickaxe, color: colours.green },
		{ name: 'Bow Arrow', component: BowArrow, color: colours.green },
		// { name: 'Dagger', component: Dagger, color: colours.red },
		{ name: 'Skull', component: Skull, color: colours.red },
		{ name: 'Ghost', component: Ghost, color: colours.blue },
		{ name: 'Crown', component: Crown, color: colours.red }
	];

	const characters: IconItem[] = [
		{ name: 'User', component: User, color: colours.blue },
		{ name: 'Users', component: Users, color: colours.green },
		{ name: 'Accessibility', component: Accessibility, color: colours.blue },
		{ name: 'Person Standing', component: PersonStanding, color: colours.green },
		{ name: 'Hand', component: Hand, color: colours.blue },
		{ name: 'Hand Helping', component: HandHelping, color: colours.green },
		{ name: 'Hand Fist', component: HandFist, color: colours.red },
		{ name: 'Brain', component: Brain, color: colours.blue },
		{ name: 'Heart', component: Heart, color: colours.red }
	];

	const alchemy: IconItem[] = [
		{ name: 'Flask Conical', component: FlaskConical, color: colours.blue },
		{ name: 'Test Tube', component: TestTube, color: colours.green },
		{ name: 'Beaker', component: Beaker, color: colours.blue },
		{ name: 'Pipette', component: Pipette, color: colours.red },
		{ name: 'Droplet', component: Droplet, color: colours.blue },
		{ name: 'Droplets', component: Droplets, color: colours.blue },
		{ name: 'Coins', component: Coins, color: colours.red },
		{ name: 'Package', component: Package, color: colours.green },
		{ name: 'Boxes', component: Boxes, color: colours.green },
		{ name: 'Box', component: Box, color: colours.blue },
		{ name: 'Archive', component: Archive, color: colours.red }
	];

	const nature: IconItem[] = [
		{ name: 'Leaf', component: Leaf, color: colours.green },
		{ name: 'Sprout', component: Sprout, color: colours.green },
		{ name: 'Flower', component: Flower, color: colours.red },
		{ name: 'Flower 2', component: Flower2, color: colours.green },
		{ name: 'Wheat', component: Wheat, color: colours.green },
		// { name: 'Mushroom', component: Mushroom, color: colours.red },
		{ name: 'Tree Pine', component: TreePine, color: colours.green },
		{ name: 'Trees', component: Trees, color: colours.green },
		{ name: 'Clover', component: Clover, color: colours.green },
		{ name: 'Fish', component: Fish, color: colours.blue },
		{ name: 'Bird', component: Bird, color: colours.blue },
		{ name: 'Rabbit', component: Rabbit, color: colours.green },
		{ name: 'Bug', component: Bug, color: colours.green },
		{ name: 'Paw Print', component: PawPrint, color: colours.green }
	];

	const elements: IconItem[] = [
		{ name: 'Flame', component: Flame, color: colours.red },
		{ name: 'Droplet', component: Droplet, color: colours.blue },
		{ name: 'Waves', component: Waves, color: colours.blue },
		{ name: 'Snowflake', component: Snowflake, color: colours.blue },
		{ name: 'Cloud', component: Cloud, color: colours.blue },
		{ name: 'Cloud Rain', component: CloudRain, color: colours.blue },
		{ name: 'Cloud Snow', component: CloudSnow, color: colours.blue },
		// { name: 'Ice', component: Ice, color: colours.blue },
		{ name: 'Wind', component: Wind, color: colours.blue },
		{ name: 'Tornado', component: Tornado, color: colours.blue },
		{ name: 'Mountain', component: Mountain, color: colours.green },
		{ name: 'Tree Pine', component: TreePine, color: colours.green },
		{ name: 'Sun', component: Sun, color: colours.red },
		{ name: 'Moon', component: Moon, color: colours.blue }
	];

	const game: IconItem[] = [
		{ name: 'Dice 1', component: Dice1, color: colours.red },
		{ name: 'Dice 2', component: Dice2, color: colours.blue },
		{ name: 'Dice 3', component: Dice3, color: colours.green },
		{ name: 'Dice 4', component: Dice4, color: colours.red },
		{ name: 'Dice 5', component: Dice5, color: colours.blue },
		{ name: 'Dice 6', component: Dice6, color: colours.green },
		{ name: 'Dice', component: Dice, color: colours.red },
		{ name: 'Gamepad', component: Gamepad2, color: colours.blue },
		{ name: 'Puzzle', component: Puzzle, color: colours.green },
		// { name: 'Puzzle Piece', component: PuzzlePiece, color: colours.green },
		// { name: 'Playing Card', component: PlayingCard, color: colours.red },
		{ name: 'Spade', component: Spade, color: colours.blue },
		{ name: 'Club', component: Club, color: colours.green },
		{ name: 'Trophy', component: Trophy, color: colours.red },
		{ name: 'Medal', component: Medal, color: colours.blue },
		{ name: 'Award', component: Award, color: colours.green },
		{ name: 'Timer', component: Timer, color: colours.red },
		{ name: 'Hourglass', component: Hourglass, color: colours.blue },
		{ name: 'Shuffle', component: Shuffle, color: colours.green },
		{ name: 'Repeat', component: Repeat, color: colours.blue },
		{ name: 'Layers', component: Layers, color: colours.green },
		{ name: 'Layers 2', component: Layers2, color: colours.red }
	];

	const sections: IconSection[] = [
		{
			title: 'Magic & Mystical',
			description: 'Arcane symbols, celestial imagery and magical effects.',
			icons: magic
		},
		{
			title: 'Geometry & Symbols',
			description: 'Circles, triangles, gems and other strong visual symbols.',
			icons: geometry
		},
		{
			title: 'Adventure & Exploration',
			description: 'Maps, travel, discovery and fantasy locations.',
			icons: adventure
		},
		{
			title: 'Combat',
			description: 'Weapons, defence, danger and heroic imagery.',
			icons: combat
		},
		{
			title: 'Characters',
			description: 'Characters, abilities and player-related symbols.',
			icons: characters
		},
		{
			title: 'Alchemy & Resources',
			description: 'Potions, materials, treasure and resources.',
			icons: alchemy
		},
		{
			title: 'Nature',
			description: 'Plants, animals and life.',
			icons: nature
		},
		{
			title: 'Elements',
			description: 'Fire, water, ice, earth, wind and weather.',
			icons: elements
		},
		{
			title: 'Board Game',
			description: 'Dice, cards, rewards and game mechanics.',
			icons: game
		}
	];
</script>

<div class="mx-auto max-w-7xl space-y-12 px-4 py-8">

	<header class="space-y-3">
		<h1 class="h1">Fantasy Icon Gallery</h1>
		<p class="text-surface-500">
			A collection of Lucide icons for magic, fantasy adventure, board games,
			resources and elemental systems.
		</p>
	</header>

	{#each sections as section}
		<section class="space-y-4">

			<div>
				<h2 class="h2">{section.title}</h2>
				<p class="text-surface-500">{section.description}</p>
			</div>

			<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">

				{#each section.icons as icon}
					<div
						class="flex min-h-32 flex-col items-center justify-center gap-3 rounded-lg border border-surface-300 bg-surface-50 p-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-surface-700 dark:bg-surface-900"
					>
						<svelte:component
							this={icon.component}
							size={48}
							strokeWidth={1.75}
							color={icon.color}
						/>

						<span class="text-sm font-medium">
							{icon.name}
						</span>
					</div>
				{/each}

			</div>

		</section>
	{/each}

</div>