import React from 'react';
import {AbsoluteFill, spring, useVideoConfig} from 'remotion';
import {COLORS, tween} from '../lib';
import {BODY_FONT, TITLE_FONT} from '../fonts';

const outline = (px: number, color = '#000') => ({
	WebkitTextStroke: `${px}px ${color}`,
	paintOrder: 'stroke fill' as const,
});

/** Judul hook: "11 KUCING VS 1 IKAN ASIN" */
export const HookTitle: React.FC<{frame: number; exitAt: number}> = ({frame, exitAt}) => {
	const {fps} = useVideoConfig();
	const s1 = spring({frame, fps, config: {damping: 11, stiffness: 180}});
	const s2 = spring({frame: frame - 6, fps, config: {damping: 9, stiffness: 220}});
	const s3 = spring({frame: frame - 12, fps, config: {damping: 11, stiffness: 180}});
	const out = tween(frame, [exitAt, exitAt + 8], [0, 1]);
	const wobble = Math.sin(frame * 0.25) * 2;
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 230, opacity: 1 - out, transform: `translateY(${-out * 120}px)`}}>
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `rotate(${-3 + wobble}deg)`}}>
				<div
					style={{
						fontFamily: TITLE_FONT,
						fontSize: 150,
						lineHeight: 1,
						color: COLORS.jersey,
						...outline(14),
						transform: `scale(${1.6 - 0.6 * s1})`,
						opacity: Math.min(1, s1 * 2),
						textShadow: '0 10px 0 #000',
						letterSpacing: 4,
					}}
				>
					11 KUCING
				</div>
				<div
					style={{
						marginTop: -6,
						width: 150,
						height: 150,
						borderRadius: '50%',
						background: COLORS.red,
						border: '10px solid #000',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: TITLE_FONT,
						fontSize: 96,
						color: '#fff',
						...outline(6),
						transform: `scale(${s2}) rotate(${(1 - s2) * 180}deg)`,
						zIndex: 2,
						boxShadow: '0 8px 0 #000',
					}}
				>
					VS
				</div>
				<div
					style={{
						marginTop: -6,
						fontFamily: TITLE_FONT,
						fontSize: 136,
						lineHeight: 1,
						color: COLORS.gold,
						...outline(14),
						transform: `scale(${1.6 - 0.6 * s3})`,
						opacity: Math.min(1, s3 * 2),
						textShadow: '0 10px 0 #000',
						letterSpacing: 4,
					}}
				>
					1 IKAN ASIN
				</div>
			</div>
		</AbsoluteFill>
	);
};

/** Papan skor ala siaran TV */
export const Scoreboard: React.FC<{
	frame: number;
	matchSeconds: number;
	status?: string;
	statusColor?: string;
	enter: number;
}> = ({frame, matchSeconds, status, statusColor = COLORS.red, enter}) => {
	const {fps} = useVideoConfig();
	const s = spring({frame: frame - enter, fps, config: {damping: 14}});
	const mm = String(Math.floor(matchSeconds / 60)).padStart(2, '0');
	const ss = String(Math.floor(matchSeconds % 60)).padStart(2, '0');
	return (
		<div
			style={{
				position: 'absolute',
				left: 60,
				top: 150,
				display: 'flex',
				alignItems: 'stretch',
				fontFamily: BODY_FONT,
				fontWeight: 900,
				fontSize: 38,
				transform: `translateY(${(1 - s) * -200}px)`,
				boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
				borderRadius: 14,
				overflow: 'hidden',
			}}
		>
			<div style={{background: COLORS.jersey, color: '#fff', padding: '10px 18px'}}>KCG</div>
			<div style={{background: '#fff', color: '#111', padding: '10px 18px'}}>0 - 0</div>
			<div style={{background: '#8A6634', color: '#fff', padding: '10px 18px'}}>ASN</div>
			<div style={{background: '#111', color: COLORS.yellow, padding: '10px 18px', minWidth: 120, textAlign: 'center'}}>
				{mm}:{ss}
			</div>
			{status ? (
				<div style={{background: statusColor, color: '#fff', padding: '10px 18px'}}>{status}</div>
			) : null}
		</div>
	);
};

/** Lower third info pemain */
export const LowerThird: React.FC<{
	frame: number;
	enter: number;
	exit: number;
	title: string;
	subtitle?: string;
	color?: string;
	top?: number;
}> = ({frame, enter, exit, title, subtitle, color = COLORS.gold, top = 1010}) => {
	const inX = tween(frame, [enter, enter + 10], [-900, 0]);
	const outX = tween(frame, [exit, exit + 8], [0, -900]);
	if (frame < enter || frame > exit + 10) return null;
	return (
		<div style={{position: 'absolute', left: 60, top, transform: `translateX(${inX + outX}px)`}}>
			<div
				style={{
					display: 'inline-block',
					background: color,
					color: '#111',
					fontFamily: TITLE_FONT,
					fontSize: 76,
					padding: '4px 28px',
					letterSpacing: 2,
					transform: 'skewX(-8deg)',
					border: '6px solid #111',
				}}
			>
				{title}
			</div>
			{subtitle ? (
				<div
					style={{
						marginTop: 6,
						display: 'block',
						width: 'fit-content',
						background: '#111',
						color: '#fff',
						fontFamily: BODY_FONT,
						fontWeight: 800,
						fontSize: 36,
						padding: '8px 24px',
						transform: 'skewX(-8deg)',
					}}
				>
					{subtitle}
				</div>
			) : null}
		</div>
	);
};

/** Teks besar "cap" yang menghantam layar */
export const Stamp: React.FC<{
	frame: number;
	at: number;
	until: number;
	text: string;
	color?: string;
	bg?: string;
	top?: number;
	rotate?: number;
	size?: number;
}> = ({frame, at, until, text, color = '#fff', bg = COLORS.red, top = 560, rotate = -6, size = 110}) => {
	const {fps} = useVideoConfig();
	if (frame < at || frame > until + 6) return null;
	const s = spring({frame: frame - at, fps, config: {damping: 10, stiffness: 260}});
	const out = tween(frame, [until, until + 6], [1, 0]);
	return (
		<AbsoluteFill style={{alignItems: 'center', top}}>
			<div
				style={{
					fontFamily: TITLE_FONT,
					fontSize: size,
					color,
					background: bg,
					padding: '6px 34px',
					border: '8px solid #111',
					borderRadius: 18,
					...outline(6),
					letterSpacing: 3,
					transform: `scale(${(2.2 - 1.2 * s) * out}) rotate(${rotate}deg)`,
					opacity: Math.min(1, s * 3) * out,
					boxShadow: '0 12px 0 #111',
					textAlign: 'center',
					maxWidth: 900,
				}}
			>
				{text}
			</div>
		</AbsoluteFill>
	);
};

/** Garis kecepatan radial ala anime */
export const SpeedLines: React.FC<{frame: number; opacity: number; color?: string}> = ({frame, opacity, color = '#fff'}) => {
	if (opacity <= 0) return null;
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity}}>
			{Array.from({length: 48}).map((_, i) => {
				const a = (i / 48) * Math.PI * 2 + Math.sin(i * 12.9) * 0.05;
				const jitter = ((frame * 37 + i * 53) % 100) / 100;
				const r1 = 520 + jitter * 160;
				const r2 = 1400;
				return (
					<path
						key={i}
						d={`M${540 + Math.cos(a) * r1} ${960 + Math.sin(a) * r1} L${540 + Math.cos(a - 0.015) * r2} ${960 + Math.sin(a - 0.015) * r2} L${540 + Math.cos(a + 0.015) * r2} ${960 + Math.sin(a + 0.015) * r2} Z`}
						fill={color}
						opacity={0.55}
					/>
				);
			})}
		</svg>
	);
};

export const Flash: React.FC<{frame: number; at: number; dur?: number; color?: string}> = ({frame, at, dur = 6, color = '#fff'}) => {
	const o = tween(frame, [at, at + 1, at + dur], [0, 0.9, 0]);
	if (o <= 0) return null;
	return <AbsoluteFill style={{background: color, opacity: o}} />;
};

export const Bubble: React.FC<{x: number; y: number; scale: number; children: React.ReactNode}> = ({x, y, scale, children}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -100%) scale(${scale})`, transformOrigin: '50% 100%'}}>
		<div
			style={{
				background: '#fff',
				border: '6px solid #111',
				borderRadius: 60,
				padding: '20px 34px',
				fontFamily: TITLE_FONT,
				fontSize: 70,
				color: '#111',
				whiteSpace: 'nowrap',
			}}
		>
			{children}
		</div>
		<div style={{position: 'absolute', left: 40, bottom: -34, width: 28, height: 28, borderRadius: '50%', background: '#fff', border: '5px solid #111'}} />
		<div style={{position: 'absolute', left: 18, bottom: -62, width: 16, height: 16, borderRadius: '50%', background: '#fff', border: '4px solid #111'}} />
	</div>
);
