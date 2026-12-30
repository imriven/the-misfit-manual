export type Category = {
	slug: string;
	title: string;
	description: string;
	color: string;
	image: string;
	topics: string[];
};

export const categories: Category[] = [
	{
		slug: 'getting-started',
		title: 'Getting Started',
		description: 'Find your footing in the chaos.',
		color: '#39c4ff',
		image: 'getting-started',
		topics: ['Early-game priorities', 'Daily routine', 'Free-to-play progression']
	},
	{
		slug: 'events',
		title: 'Event Center',
		description: 'VS, Arms Race & daily strategy.',
		color: '#f38eea',
		image: 'event-center',
		topics: ['Alliance Duel', 'Arms Race', 'Daily VS', 'Event schedule', 'Points', 'Speed-ups']
	},
	{
		slug: 'base-development',
		title: 'Base Development',
		description: 'Build smarter, grow stronger.',
		color: '#ffab54',
		image: 'base-development',
		topics: ['HQ upgrades', 'Building requirements', 'Construction', 'Research']
	},
	{
		slug: 'heroes',
		title: 'Heroes & Equipment',
		description: 'Make every hero count.',
		color: '#ffd16b',
		image: 'heroes-equipment',
		topics: ['Hero counters', 'Formation bonuses', 'Wall of Honor', 'Shards', 'Orange gear']
	},
	{
		slug: 'troops',
		title: 'Troops & Training',
		description: 'Prepare your army for battle.',
		color: '#83e774',
		image: 'troops-training',
		topics: ['Troop ladder', 'Waterfall training', 'Barracks', 'Promotion']
	},
	{
		slug: 'airship',
		title: 'Tactical Airship',
		description: 'Take your power to new heights.',
		color: '#67daff',
		image: 'tactical-airship',
		topics: ['Airship XP', 'Parts', 'Component chests', 'Skill chips']
	},
	{
		slug: 'missions',
		title: 'Missions & Raiding',
		description: 'Secure supplies and hidden rewards.',
		color: '#61b8ff',
		image: 'missions-raiding',
		topics: ['Covert missions', 'Trade trucks', 'Other server', 'Treasure maps', 'Excavations']
	},
	{
		slug: 'warzone',
		title: 'Alliance & Warzone',
		description: 'Coordinate, defend and conquer.',
		color: '#ff756c',
		image: 'alliance-warzone',
		topics: ['Warzone Showdown', 'Capitol', 'Cannons', 'NAP', 'Alliance rules']
	},
	{
		slug: 'resources',
		title: 'Resources & Economy',
		description: 'Spend wisely. Save strategically.',
		color: '#ffbf64',
		image: 'resources-economy',
		topics: ['Food', 'Iron', 'Coins', 'Resource gathering', 'Speed-ups', 'F2P']
	},
	{
		slug: 'glossary',
		title: 'Field Glossary',
		description: 'Decode the language of Top Force.',
		color: '#d4a0ff',
		image: 'field-glossary',
		topics: ['Abbreviations', 'Definitions', 'VS', 'RSS', 'UR', 'NAP']
	}
];

// Add a guide's slug here when its reference content is ready to publish.
// The homepage preview stays available while the individual guides are in development.
const publishedGuideSlugs = new Set<string>([]);

export function isGuidePublished(slug: string): boolean {
	return publishedGuideSlugs.has(slug);
}
