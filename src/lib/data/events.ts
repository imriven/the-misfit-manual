export type DuelDay = {
	day: number;
	name: string;
	weekday: string;
	color: string;
	focus: string[];
	save: string[];
	strategy: string;
	prepare: string;
};

export const duelDays: DuelDay[] = [
	{
		day: 1,
		weekday: 'Monday',
		name: 'Radar Special Training',
		color: '#7de0ff',
		focus: ['Radar tasks and stamina', 'Airship XP and parts', 'Gathering and hero XP'],
		save: [
			'Construction, research and training speed-ups',
			'Hero shards, recruitment tickets and skill medals',
			'Airship component chests'
		],
		strategy:
			'Bank completed radar tasks before reset, without exceeding storage capacity. Time gathering returns for Day 1.',
		prepare: 'Save construction speed-ups, UR trucks and covert missions for Tuesday.'
	},
	{
		day: 2,
		weekday: 'Tuesday',
		name: 'Base Development',
		color: '#ffbe60',
		focus: [
			'Construction speed-ups and building power',
			'UR trade trucks and covert missions',
			'Specialist recruitment'
		],
		save: [
			'Research and training speed-ups',
			'Hero shards and recruitment tickets',
			'Valor badges and component chests'
		],
		strategy:
			'Prioritize orange trucks and missions. Schedule major building completions for today and align construction with Arms Race when possible.',
		prepare: 'Save research speed-ups, valor badges and component chests.'
	},
	{
		day: 3,
		weekday: 'Wednesday',
		name: 'Tech Advancements',
		color: '#67dfc5',
		focus: [
			'Research speed-ups and tech power',
			'Valor badges and airship component chests',
			'Radar tasks'
		],
		save: [
			'Construction and training speed-ups',
			'Hero shards, recruitment tickets and skill medals'
		],
		strategy:
			'Stockpile component chests. Consider Alliance Duel research to improve future scoring.',
		prepare: 'Save hero shards, recruitment tickets, skill medals and hero XP.'
	},
	{
		day: 4,
		weekday: 'Thursday',
		name: 'Heroes Progression',
		color: '#d4a0ff',
		focus: ['Hero shards and recruitment tickets', 'Skill medals and hero XP'],
		save: ['Construction, research and training speed-ups', 'Airship materials and valor badges'],
		strategy:
			'Focus on your main squad. Choose your hero investment before spending universal shards.',
		prepare: 'Stockpile training speed-ups and prepare low-tier troops for Friday.'
	},
	{
		day: 5,
		weekday: 'Friday',
		name: 'War Preparations',
		color: '#f6cf66',
		focus: [
			'Training, construction and research speed-ups',
			'Troop training, building and tech power',
			'Radar tasks'
		],
		save: ['Hero shards and recruitment tickets', 'Healing speed-ups and airship materials'],
		strategy:
			'Prepare a troop ladder with staggered barracks and check promotion scoring in-game. Align training with Unit Boost when available.',
		prepare: 'Ready shields, hospitals, trucks and covert missions for Saturday.'
	},
	{
		day: 6,
		weekday: 'Saturday',
		name: 'Opposing Forces',
		color: '#ff8c78',
		focus: [
			'Healing, construction, research and training speed-ups',
			'UR trucks and covert missions',
			'Eligible combat against the matched alliance'
		],
		save: ['Hero shards, skill medals and recruitment tickets', 'Airship materials'],
		strategy:
			'If fighting is not suitable, shield and contribute with trucks, missions and eligible speed-ups. Follow your server rules.',
		prepare: 'Recover safely and begin saving for next week.'
	},
	{
		day: 7,
		weekday: 'Sunday',
		name: 'Recovery & Preparation',
		color: '#a5b9dd',
		focus: ['Essential maintenance and gathering', 'Prepare for the coming week'],
		save: ['Nonessential speed-ups', 'Hero and airship development materials'],
		strategy:
			'Use the quieter day to prepare. Check the in-game event schedule for any exceptions.',
		prepare: 'Prepare radar tasks, stamina, gathering and airship resources for Monday.'
	}
];

export const speedupRows = [
	{ name: 'Construction', days: [2, 5, 6] },
	{ name: 'Research', days: [3, 5, 6] },
	{ name: 'Training', days: [5, 6] },
	{ name: 'Healing', days: [6] },
	{ name: 'Universal*', days: [2, 3, 5, 6] }
];
