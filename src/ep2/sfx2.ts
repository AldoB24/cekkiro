import type {Cue} from '../data/sfx';

const SFX_MASTER = 0.56;
const TRIM: Record<string, number> = {
	'bass-hit': 0.45,
	'impact-big': 0.7,
	'swoosh-vacuum': 0.6,
	boing: 0.7,
	'door-slam': 0.7,
	rooster: 0.6,
	frying: 0.8,
};
const c = (at: number, src: string, vol: number, dur?: number, fadeOut?: number): Cue => ({
	at,
	src,
	vol: vol * SFX_MASTER * (TRIM[src] ?? 1),
	dur,
	fadeOut,
});

export const SFX2: Cue[] = [
	// Scene 1 — gang pagi, poster
	c(0.0, 'rooster', 0.6),
	c(0.15, 'impact-big', 0.45, 2.2, 1),
	c(0.5, 'pop-bubble', 0.35),
	c(0.8, 'pop-bubble', 0.35),
	c(1.1, 'pop-bubble', 0.35),
	c(1.4, 'pop-bubble', 0.35),
	c(3.5, 'whoosh-air', 0.45),
	c(3.64, 'bass-hit', 0.6),
	c(3.66, 'paper-crinkle', 0.4, 1.2, 0.4),
	// Scene 2 — menyamar
	c(5.85, 'whoosh-fast', 0.45),
	c(6.74, 'swoosh-short', 0.5),
	c(6.9, 'click-ui', 0.5),
	c(8.22, 'pop-hard', 0.45),
	c(9.28, 'boing', 0.5),
	c(10.12, 'ding-correct', 0.45),
	c(10.2, 'sparkle', 0.35),
	c(11.0, 'fail-piano', 0.45),
	c(12.08, 'glitch-small', 0.35),
	// Scene 3 — Oyen mengendus
	c(13.15, 'whoosh-fast', 0.45),
	c(13.82, 'sniff', 0.75, 3, 0.6),
	c(15.06, 'swoosh-short', 0.4),
	c(15.1, 'click-select', 0.35),
	c(16.3, 'impact-quick-zoom', 0.45),
	c(18.14, 'bass-hit', 0.6),
	c(18.2, 'meow-hungry', 0.55),
	// Scene 4 — warung, koran terbalik
	c(18.9, 'whoosh-air', 0.45),
	c(19.1, 'door-bell-cartoon', 0.35),
	c(20.94, 'page-turn', 0.7),
	c(21.6, 'page-turn', 0.5),
	c(22.76, 'impact-quick-zoom', 0.5),
	c(24.06, 'trombone-sad', 0.45),
	// Scene 5 — panik, lukisan
	c(25.0, 'door-bell-cartoon', 0.45),
	c(25.06, 'panic-squeak', 0.6),
	c(25.3, 'gasp-cartoon', 0.5),
	c(25.88, 'whoosh-fast', 0.5),
	c(26.4, 'squeaky', 0.45),
	c(27.54, 'camera-shutter', 0.35),
	c(28.26, 'sparkle', 0.35),
	c(28.76, 'tick-tock', 0.55, 2.2, 0.3),
	c(31.04, 'tick-tock', 0.6, 1.9, 0.4),
	c(31.04, 'whoosh-air', 0.35),
	// Scene 6 — wasit terlalu dekat
	c(32.95, 'whoosh-fast', 0.45),
	c(33.2, 'heartbeat', 0.6),
	c(34.96, 'impact-quick-zoom', 0.5),
	c(36.6, 'riser', 0.4),
	c(37.62, 'pop-light', 0.5),
	c(39.64, 'heartbeat', 0.5),
	// Scene 7 — pesanan & tangan ibu
	c(40.46, 'service-bell', 0.6),
	c(41.4, 'pop-hard', 0.45),
	c(43.18, 'swoosh-vacuum', 0.45),
	c(44.1, 'squeaky', 0.5),
	c(45.1, 'gasp', 0.5),
	c(45.4, 'bass-hit', 0.55),
	c(46.4, 'whoosh-air', 0.45),
	c(46.9, 'meow-angry', 0.35),
	c(47.64, 'pop-hard', 0.45),
	// Scene 8 — dapur, bersambung
	c(48.3, 'door-slam', 0.7),
	c(48.5, 'frying', 0.45, 11.5, 3),
	c(48.9, 'knock', 0.6),
	c(49.6, 'knock', 0.6),
	c(49.9, 'meow-begging', 0.35),
	c(50.3, 'knock', 0.55),
	c(50.4, 'impact-quick-zoom', 0.45),
	c(51.1, 'pot-lid', 0.5),
	c(51.35, 'impact-big', 0.4, 2.5, 1),
	c(51.96, 'pop-bubble', 0.5),
	c(53.42, 'pop-hard', 0.45),
	c(53.6, 'notif-positive', 0.35),
];

export const AMBIENCE2 = [
	{from: 0, to: 18.9, src: 'birds', vol: 0.12},
	{from: 0, to: 18.9, src: 'urban-ambience', vol: 0.06},
];
