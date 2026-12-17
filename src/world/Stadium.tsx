import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {COLORS, H, W} from '../lib';
import {TITLE_FONT} from '../fonts';

const CROWD_COLORS = ['#FF7A1A', '#FFD23F', '#F4EFE6', '#98A2AE', '#E85D75', '#6FC3FF', '#8B5A3C', '#33333D'];

const crowd = (() => {
	const heads: {x: number; y: number; c: string; s: number; ph: number}[] = [];
	for (let row = 0; row < 8; row++) {
		const y = 470 + row * 44;
		const offset = row % 2 === 0 ? 0 : 20;
		for (let x = -10 + offset; x < W + 40; x += 40) {
			const i = heads.length;
			heads.push({
				x: x + (random(`x${i}`) - 0.5) * 10,
				y,
				c: CROWD_COLORS[Math.floor(random(`c${i}`) * CROWD_COLORS.length)],
				s: 15 + random(`s${i}`) * 5,
				ph: random(`p${i}`) * Math.PI * 2,
			});
		}
	}
	return heads;
})();

export const FIELD_TOP = 840;
export const GOAL = {left: 290, right: 790, top: 650, bottom: 900};

export const Stadium: React.FC<{
	frame: number;
	/** 0..1 seberapa heboh penonton */
	excitement?: number;
	/** 0..1 lampu redup (ending) */
	dim?: number;
	flashes?: boolean;
	emptyCrowd?: number; // 0..1 penonton hilang
	dusk?: boolean;
}> = ({frame, excitement = 0.5, dim = 0, flashes = true, emptyCrowd = 0, dusk = false}) => {
	const flicker = 0.92 + Math.sin(frame * 0.7) * 0.04 + Math.sin(frame * 1.3) * 0.03;
	return (
		<AbsoluteFill>
			{/* langit malam */}
			<AbsoluteFill
				style={{
					background: dusk
						? 'linear-gradient(180deg, #5B3C8C 0%, #C4587A 35%, #FF8E5A 62%, #FFC46B 100%)'
						: `linear-gradient(180deg, #050826 0%, ${COLORS.night} 40%, #2A1B5C 70%, #3B2470 100%)`,
				}}
			/>
			{dusk ? (
				<div
					style={{
						position: 'absolute',
						left: 380,
						top: 300,
						width: 320,
						height: 320,
						borderRadius: '50%',
						background: 'radial-gradient(circle, #FFF1B8 0%, #FFC46B 50%, rgba(255,196,107,0) 72%)',
					}}
				/>
			) : null}
			{/* bintang */}
			{(dusk ? [] : Array.from({length: 40})).map((_, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: random(`sx${i}`) * W,
						top: random(`sy${i}`) * 440,
						width: 3,
						height: 3,
						borderRadius: 3,
						background: '#fff',
						opacity: 0.3 + 0.5 * Math.abs(Math.sin(frame * 0.05 + i)),
					}}
				/>
			))}
			{/* tiang lampu stadion */}
			{[110, 970].map((lx, i) => (
				<React.Fragment key={lx}>
					<div style={{position: 'absolute', left: lx - 8, top: 170, width: 16, height: 320, background: '#1A1F3D'}} />
					<div
						style={{
							position: 'absolute',
							left: lx - 90,
							top: 100,
							width: 180,
							height: 90,
							background: '#1A1F3D',
							borderRadius: 10,
							display: 'grid',
							gridTemplateColumns: 'repeat(4, 1fr)',
							gap: 8,
							padding: 10,
						}}
					>
						{Array.from({length: 8}).map((__, k) => (
							<div key={k} style={{background: '#FFFBE6', borderRadius: 6, boxShadow: '0 0 18px #FFF6C2'}} />
						))}
					</div>
					<div
						style={{
							position: 'absolute',
							left: lx - 420,
							top: 145 - 420,
							width: 840,
							height: 840,
							borderRadius: '50%',
							background: 'radial-gradient(circle, rgba(255,250,215,0.55) 0%, rgba(255,250,215,0.12) 35%, rgba(255,250,215,0) 65%)',
							opacity: flicker * (1 - dim * 0.85) * (i === 0 ? 1 : 0.95) * (dusk ? 0.25 : 1),
						}}
					/>
					{/* sorot cahaya ke lapangan */}
					<div
						style={{
							position: 'absolute',
							left: lx - 60,
							top: 150,
							width: 120,
							height: 1300,
							background: 'linear-gradient(180deg, rgba(255,250,215,0.22), rgba(255,250,215,0))',
							transform: `rotate(${i === 0 ? -24 : 24}deg)`,
							transformOrigin: '50% 0%',
							opacity: (1 - dim) * (dusk ? 0.2 : 1),
							filter: 'blur(6px)',
						}}
					/>
				</React.Fragment>
			))}
			{/* tribun */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 440,
					width: W,
					height: 420,
					background: 'linear-gradient(180deg, #1B1F45, #2B2F5E)',
				}}
			/>
			{Array.from({length: 8}).map((_, r) => (
				<div
					key={r}
					style={{position: 'absolute', left: 0, top: 486 + r * 44, width: W, height: 6, background: 'rgba(0,0,0,0.25)'}}
				/>
			))}
			{/* penonton */}
			{crowd.map((p, i) => {
				const jump = Math.max(0, Math.sin(frame * (0.25 + excitement * 0.2) + p.ph)) * 16 * excitement;
				const gone = random(`g${i}`) < emptyCrowd;
				if (gone) return null;
				return (
					<div key={i} style={{position: 'absolute', left: p.x - p.s, top: p.y - p.s * 2 - jump}}>
						<div style={{width: p.s * 2, height: p.s * 2, borderRadius: '50%', background: p.c, opacity: 0.92 - dim * 0.5}} />
						{excitement > 0.6 && i % 5 === 0 ? (
							<div
								style={{
									position: 'absolute',
									left: p.s - 3,
									top: -p.s * 1.6,
									width: 6,
									height: p.s * 1.6,
									background: p.c,
									borderRadius: 4,
									transform: `rotate(${Math.sin(frame * 0.5 + p.ph) * 20}deg)`,
									transformOrigin: '50% 100%',
								}}
							/>
						) : null}
					</div>
				);
			})}
			{/* blitz kamera penonton */}
			{flashes
				? Array.from({length: 6}).map((_, i) => {
						const period = 23 + i * 7;
						const t = (frame + i * 11) % period;
						if (t > 2) return null;
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: random(`fx${i}-${Math.floor((frame + i * 11) / period)}`) * W - 20,
									top: 470 + random(`fy${i}-${Math.floor((frame + i * 11) / period)}`) * 320,
									width: 40,
									height: 40,
									borderRadius: '50%',
									background: 'radial-gradient(circle, #fff 0%, rgba(255,255,255,0) 70%)',
								}}
							/>
						);
				  })
				: null}
			{/* papan iklan berjalan */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 800,
					width: W,
					height: 48,
					background: '#111',
					borderTop: '4px solid #FF7A1A',
					borderBottom: '4px solid #FF7A1A',
					overflow: 'hidden',
					whiteSpace: 'nowrap',
				}}
			>
				<div
					style={{
						fontFamily: TITLE_FONT,
						fontSize: 34,
						lineHeight: '40px',
						color: COLORS.gold,
						letterSpacing: 3,
						transform: `translateX(${-((frame * 3) % 900)}px)`,
					}}
				>
					{'KUCING UNITED  •  IKAN ASIN FC  •  LIGA MEONG 2026  •  '.repeat(6)}
				</div>
			</div>
			{/* lapangan */}
			<div style={{position: 'absolute', left: 0, top: FIELD_TOP + 12, width: W, height: H - FIELD_TOP, background: COLORS.grass}}>
				{Array.from({length: 9}).map((_, i) => {
					const top = 60 * i + i * i * 6;
					const h = 60 + (2 * i + 1) * 6;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: 0,
								top,
								width: W,
								height: h,
								background: i % 2 === 0 ? COLORS.grass : COLORS.grassDark,
							}}
						/>
					);
				})}
			</div>
			{/* garis lapangan */}
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
				<g stroke="rgba(255,255,255,0.85)" strokeWidth={6} fill="none">
					<path d={`M0 ${FIELD_TOP + 60} H${W}`} />
					<path d="M150 900 L60 1100 H1020 L930 900" />
					<path d="M330 900 L310 960 H770 L750 900" />
					<path d="M380 1100 Q540 1190 700 1100" />
					<ellipse cx={540} cy={1640} rx={420} ry={150} />
					<path d={`M0 1640 H${W}`} />
				</g>
				<circle cx={540} cy={1640} r={10} fill="#fff" />
			</svg>
			{/* gelap untuk ending */}
			<AbsoluteFill style={{background: '#000', opacity: dim * 0.55}} />
		</AbsoluteFill>
	);
};

export const Goal: React.FC = () => {
	const {left, right, top, bottom} = GOAL;
	const depth = 50;
	const lines: React.ReactNode[] = [];
	for (let x = left + depth; x <= right - depth; x += 22) {
		lines.push(<path key={`v${x}`} d={`M${x} ${top - 20} V${bottom - 30}`} />);
	}
	for (let y = top - 20; y <= bottom - 30; y += 22) {
		lines.push(<path key={`h${y}`} d={`M${left + depth} ${y} H${right - depth}`} />);
	}
	return (
		<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
			<g stroke="rgba(255,255,255,0.45)" strokeWidth={2.5}>
				{lines}
				<path d={`M${left} ${top} L${left + depth} ${top - 20} M${right} ${top} L${right - depth} ${top - 20}`} />
				<path d={`M${left} ${bottom} L${left + depth} ${bottom - 30} M${right} ${bottom} L${right - depth} ${bottom - 30}`} />
				<path d={`M${left + depth} ${top - 20} V${bottom - 30} M${right - depth} ${top - 20} V${bottom - 30}`} />
			</g>
			<path
				d={`M${left} ${bottom} V${top} H${right} V${bottom}`}
				stroke="#fff"
				strokeWidth={16}
				fill="none"
				strokeLinejoin="round"
			/>
			<path d={`M${left} ${bottom} V${top} H${right} V${bottom}`} stroke="#D8DDE6" strokeWidth={5} fill="none" />
		</svg>
	);
};

/** Kamera: titik (x,y) dunia diletakkan di tengah layar dengan zoom */
export const Camera: React.FC<{
	x: number;
	y: number;
	zoom: number;
	shakeX?: number;
	shakeY?: number;
	rotate?: number;
	children: React.ReactNode;
}> = ({x, y, zoom, shakeX = 0, shakeY = 0, rotate = 0, children}) => {
	// jaga agar tepi dunia tidak terlihat
	const halfW = W / 2 / zoom;
	const halfH = H / 2 / zoom;
	const cx = Math.min(Math.max(x, halfW), W - halfW);
	const cy = Math.min(Math.max(y, halfH), H - halfH);
	return (
		<AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: W,
					height: H,
					transformOrigin: '0 0',
					transform: `translate(${W / 2 - cx * zoom + shakeX}px, ${H / 2 - cy * zoom + shakeY}px) scale(${zoom}) rotate(${rotate}deg)`,
				}}
			>
				{children}
			</div>
		</AbsoluteFill>
	);
};
