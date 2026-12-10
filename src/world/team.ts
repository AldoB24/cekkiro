import {FURS, Fur} from '../characters/Cat';

export type TeamCat = {number: number; fur: Fur; x: number; y: number; scale: number};

const furs = ['grey', 'white', 'black', 'cream', 'calico', 'brown', 'oyen', 'grey', 'white', 'cream', 'black'];
const numbers = [2, 3, 4, 5, 6, 8, 7, 9, 10, 11, 1];

// Barisan line-up: 2 baris (6 belakang, 5 depan), di luar zona UI TikTok kanan
const back = [120, 282, 444, 606, 768, 930];
const front = [200, 362, 524, 686, 848];

export const TEAM: TeamCat[] = numbers.map((n, i) => {
	const isBack = i < 6;
	return {
		number: n,
		fur: FURS[furs[i]],
		x: isBack ? back[i] : front[i - 6],
		y: isBack ? 1150 : 1290,
		scale: isBack ? 0.9 : 1.02,
	};
});

export const OYEN = TEAM.find((c) => c.number === 7)!;
