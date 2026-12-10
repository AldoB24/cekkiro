import {Easing, interpolate} from 'remotion';

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const DURATION_S = 60;

/** detik -> frame */
export const f = (s: number) => Math.round(s * FPS);

/** interpolate dengan clamp + easing default */
export const tween = (
	frame: number,
	input: number[],
	output: number[],
	easing: (t: number) => number = Easing.inOut(Easing.cubic),
) =>
	interpolate(frame, input, output, {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing,
	});

/** goyangan kamera berbasis frame, amplitude dalam px */
export const shake = (frame: number, amp: number, seed = 1) => ({
	x: Math.sin(frame * 1.9 + seed) * amp + Math.sin(frame * 3.7 + seed * 2) * amp * 0.5,
	y: Math.cos(frame * 2.3 + seed) * amp + Math.sin(frame * 4.1 + seed * 3) * amp * 0.4,
});

export const COLORS = {
	jersey: '#FF7A1A',
	jerseyDark: '#D95E00',
	gold: '#FFD23F',
	yellow: '#FFE600',
	red: '#FF3B3B',
	night: '#0B1033',
	grass: '#2FA84F',
	grassDark: '#27913F',
	glove: '#39E36B',
};
