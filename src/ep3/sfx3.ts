import type {Cue} from '../data/sfx';

const SFX_MASTER = 0.56;
const TRIM: Record<string, number> = {
	'bass-hit': 0.45,
	'impact-big': 0.7,
	'swoosh-vacuum': 0.6,
	'whistle-police': 0.6,
	'fire-flame': 0.7,
	frying: 0.8,
	'bowl-clang': 0.7,
};
const c = (at: number, src: string, vol: number, dur?: number, fadeOut?: number): Cue => ({
	at,
	src,
	vol: vol * SFX_MASTER * (TRIM[src] ?? 1),
	dur,
	fadeOut,
});

export const SFX3: Cue[] = [
	// Scene 1 — dapur menegangkan
	c(0.0, 'impact-big', 0.5, 2.5, 1),
	c(0.1, 'heartbeat', 0.5),
	c(1.0, 'pop-light', 0.3),
	c(1.4, 'pop-light', 0.3),
	c(3.9, 'whoosh-air', 0.45),
	c(4.72, 'bass-hit', 0.6),
	// Scene 2 — minyak & api
	c(5.85, 'whoosh-fast', 0.45),
	c(6.36, 'liquid-bubble', 0.7),
	c(6.7, 'liquid-bubble', 0.6),
	c(7.22, 'fire-whoosh', 0.7),
	c(8.56, 'impact-quick-zoom', 0.5),
	c(8.6, 'gasp-cartoon', 0.5),
	c(9.74, 'pop-bubble', 0.5),
	c(10.6, 'glitch-small', 0.4),
	c(10.75, 'fail-piano', 0.35),
	// Scene 3 — jendela
	c(11.45, 'whoosh-fast', 0.45),
	c(12.8, 'impact-quick-zoom', 0.45),
	c(14.68, 'meow-hungry', 0.55),
	c(14.9, 'meow-sweet', 0.35),
	c(15.56, 'glitch-small', 0.3),
	c(17.42, 'pop-bubble', 0.45),
	c(17.6, 'pop-bubble', 0.4),
	c(17.8, 'pop-bubble', 0.4),
	// Scene 4 — flashback
	c(18.36, 'sparkle', 0.45),
	c(18.8, 'tape-rewind', 0.45, 1.3, 0.4),
	c(19.5, 'crowd-stadium-joy', 0.25, 2.5, 0.6),
	c(19.6, 'kick', 0.45),
	c(20.9, 'impact-quick-zoom', 0.6),
	c(20.92, 'camera-shutter', 0.35),
	c(21.0, 'crowd-victory', 0.3, 1.6, 0.6),
	c(22.0, 'whoosh-air', 0.4),
	c(22.1, 'meow-begging', 0.35),
	// Scene 5 — serbu dapur
	c(23.02, 'bass-hit', 0.6),
	c(23.64, 'impact-big', 0.45, 2, 0.8),
	c(24.95, 'whoosh-fast', 0.45),
	c(25.38, 'whistle-police', 0.75),
	c(25.85, 'whistle-short', 0.6),
	c(26.3, 'meow-angry', 0.45),
	c(26.4, 'bowl-clang', 0.55),
	c(26.7, 'pot-lid', 0.5),
	c(27.0, 'bowl-clang', 0.45),
	c(27.3, 'meow-angry', 0.35),
	// Scene 6 — sundulan
	c(28.1, 'riser', 0.45),
	c(28.9, 'kick', 0.7),
	c(28.92, 'impact-quick-zoom', 0.6),
	c(29.0, 'crowd-victory', 0.3, 2.5, 1),
	c(29.76, 'swoosh-vacuum', 0.45),
	c(30.24, 'whoosh-air', 0.5),
	c(31.66, 'boing', 0.5),
	c(32.0, 'level-complete', 0.5),
	c(32.1, 'sparkle', 0.4),
	// Scene 7 — kabur bersama
	c(33.4, 'whoosh-fast', 0.45),
	c(33.6, 'door-bell-cartoon', 0.35),
	c(34.4, 'cartoon-laugh', 0.3),
	c(35.5, 'squeaky', 0.35),
	c(36.98, 'pop-hard', 0.5),
	c(37.0, 'ding-correct', 0.35),
	// Scene 8 — senja, tamat
	c(37.7, 'whoosh-air', 0.45),
	c(37.88, 'impact-big', 0.5, 2.5, 1),
	c(38.6, 'whistle-short', 0.35),
	c(39.76, 'swoosh-short', 0.4),
	c(43.3, 'impact-quick-zoom', 0.4),
	c(43.7, 'glitch-small', 0.3),
	c(44.24, 'meow-sweet', 0.5),
	c(45.16, 'pop-hard', 0.45),
	c(45.3, 'applause', 0.45, 6, 2.5),
	// Scene 9 — kredit
	c(47.0, 'whoosh-air', 0.4),
	c(55.4, 'impact-big', 0.4, 2.5, 1),
	c(55.5, 'success', 0.4),
	c(56.4, 'pop-bubble', 0.45),
];

export const AMBIENCE3 = [
	{from: 0, to: 11.5, src: 'frying', vol: 0.1},
	{from: 22.95, to: 33.4, src: 'frying', vol: 0.07},
];
