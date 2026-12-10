// Cue SFX: [detik, file di public/sfx, volume]
export type Cue = {at: number; src: string; vol: number; dur?: number; fadeOut?: number};

// Master SFX (-5 dB) + koreksi per file yang aslinya keras, supaya VO tetap dominan
const SFX_MASTER = 0.56;
const TRIM: Record<string, number> = {'bass-hit': 0.45, 'whistle-police': 0.6, 'impact-big': 0.7, 'swoosh-vacuum': 0.6, boing: 0.7};
const c = (at: number, src: string, vol: number, dur?: number, fadeOut?: number): Cue => ({
	at,
	src,
	vol: vol * SFX_MASTER * (TRIM[src] ?? 1),
	dur,
	fadeOut,
});

export const SFX: Cue[] = [
	// Scene 1 — hook
	c(0.0, 'impact-big', 0.5, 2.5, 1),
	c(0.05, 'whoosh-fast', 0.45),
	c(0.2, 'pop-hard', 0.45),
	c(0.4, 'pop-hard', 0.4),
	c(0.65, 'pop-bubble', 0.35),
	c(0.95, 'pop-bubble', 0.35),
	c(1.25, 'pop-bubble', 0.35),
	c(1.55, 'pop-bubble', 0.35),
	// Scene 2 — Si Asin
	c(3.95, 'whoosh-fast', 0.5),
	c(6.85, 'swoosh-short', 0.5),
	c(8.88, 'pop-hard', 0.45),
	c(10.44, 'ding-correct', 0.4),
	c(13.9, 'whoosh-fast', 0.45),
	c(13.98, 'bass-hit', 0.7),
	c(14.36, 'meow-hungry', 0.55),
	c(15.18, 'impact-quick-zoom', 0.55),
	c(15.55, 'meow-sweet', 0.4),
	// Scene 3 — kick-off
	c(16.36, 'whistle-short', 0.7),
	c(16.5, 'crowd-victory', 0.3, 4, 1.5),
	c(17.44, 'kick-quick', 0.5),
	c(18.5, 'kick-quick', 0.3),
	c(19.05, 'swoosh-short', 0.45),
	c(19.6, 'kick-quick', 0.3),
	c(20.6, 'kick-quick', 0.3),
	c(21.42, 'whoosh-air', 0.5),
	c(22.46, 'bass-hit', 0.6),
	c(22.6, 'sparkle', 0.5),
	// Scene 4 — jalan pelan ke gawang
	c(24.18, 'glitch-small', 0.55),
	c(25.04, 'ball-bounce-stop', 0.45),
	c(26.9, 'heartbeat', 0.65),
	c(30.3, 'pop-hard', 0.5),
	// Scene 5 — penyelamatan
	c(31.9, 'kick', 0.6),
	c(32.15, 'whoosh-air', 0.5),
	c(33.1, 'impact-quick-zoom', 0.65),
	c(33.1, 'camera-shutter', 0.35),
	c(33.15, 'crowd-victory', 0.35, 3, 1.2),
	c(35.4, 'whoosh-fast', 0.4),
	c(36.5, 'pop-bubble', 0.35),
	c(36.85, 'pop-bubble', 0.35),
	c(37.2, 'pop-bubble', 0.35),
	c(38.7, 'sparkle', 0.45),
	c(38.9, 'crowd-laugh', 0.3),
	// Scene 6 — kabur
	c(39.6, 'whoosh-fast', 0.5),
	c(40.0, 'meow-angry', 0.4),
	c(40.65, 'impact-quick-zoom', 0.5),
	c(41.4, 'swoosh-vacuum', 0.4),
	c(41.64, 'bass-hit', 0.55),
	c(42.3, 'meow-angry', 0.35),
	c(44.08, 'boing', 0.45),
	c(44.66, 'bass-hit', 0.55),
	// Scene 7 — wasit
	c(45.42, 'whistle-police', 0.65),
	c(45.95, 'whistle-police', 0.5),
	c(46.45, 'swoosh-short', 0.5),
	c(46.75, 'meow-angry', 0.3),
	c(47.6, 'whoosh-fast', 0.45),
	c(48.4, 'impact-big', 0.45, 2.5, 1),
	c(49.5, 'meow-begging', 0.4),
	c(50.4, 'pop-hard', 0.5),
	c(50.6, 'crowd-laugh', 0.35),
	// Scene 8 — ending
	c(51.2, 'whoosh-air', 0.45),
	c(52.62, 'pop-hard', 0.45),
	c(53.1, 'pop-hard', 0.45),
	c(54.4, 'swoosh-vacuum', 0.3),
	c(55.4, 'camera-shutter', 0.4),
	c(57.44, 'trombone-sad', 0.5),
	c(58.05, 'pop-bubble', 0.5),
	c(58.5, 'notif-positive', 0.4),
];

// Ambience penonton: [mulai, selesai, file, volume]
export const AMBIENCE: {from: number; to: number; src: string; vol: number}[] = [
	{from: 0, to: 15.8, src: 'crowd-stadium-joy', vol: 0.11},
	{from: 24.0, to: 32.0, src: 'crowd-light', vol: 0.08},
	{from: 39.7, to: 51.2, src: 'crowd-stadium-joy', vol: 0.11},
];
