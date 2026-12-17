import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Fish} from '../characters/Fish';
import {BODY_FONT, TITLE_FONT} from '../fonts';
import {COLORS, W} from '../lib';

export const GROUND_Y = 1100;

// ---------------------------------------------------------------------------
// Gang kampung pagi hari
// ---------------------------------------------------------------------------
const HOUSES = [
	{x: -40, w: 300, h: 520, wall: '#F2C38B', roof: '#B5452E', door: '#6B3F22'},
	{x: 250, w: 260, h: 600, wall: '#9ED3C6', roof: '#8C3A2A', door: '#3F6B5E'},
	{x: 500, w: 300, h: 540, wall: '#F7E3A1', roof: '#C0533A', door: '#7A5A2A'},
	{x: 790, w: 330, h: 620, wall: '#E7A9A0', roof: '#963B2B', door: '#6B2F2A'},
];

export const Alley: React.FC<{frame: number; showPole?: boolean; posterTilt?: number}> = ({frame, showPole = true, posterTilt = 0}) => {
	const sunY = 260 - Math.min(frame, 300) * 0.08;
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, #8FD3FF 0%, #CDEBFF 45%, #FFE2B8 100%)'}} />
			<div
				style={{
					position: 'absolute',
					left: 760,
					top: sunY,
					width: 200,
					height: 200,
					borderRadius: '50%',
					background: 'radial-gradient(circle, #FFF6C9 0%, #FFD86B 55%, rgba(255,216,107,0) 72%)',
				}}
			/>
			{[0, 1, 2].map((i) => {
				const x = ((frame * (0.4 + i * 0.15) + i * 420) % 1500) - 300;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: 120 + i * 90, width: 240, height: 70, borderRadius: 40, background: 'rgba(255,255,255,0.85)'}} />
				);
			})}
			{/* rumah-rumah */}
			{HOUSES.map((h, i) => {
				const top = GROUND_Y - h.h;
				return (
					<div key={i} style={{position: 'absolute', left: h.x, top, width: h.w, height: h.h}}>
						<div
							style={{
								position: 'absolute',
								left: -24,
								top: -70,
								width: h.w + 48,
								height: 90,
								background: h.roof,
								clipPath: 'polygon(8% 0, 92% 0, 100% 100%, 0 100%)',
								backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 4px, transparent 4px 36px)',
							}}
						/>
						<div style={{position: 'absolute', inset: 0, top: 20, background: h.wall, borderLeft: '4px solid rgba(0,0,0,0.12)'}} />
						<div style={{position: 'absolute', left: 30, top: 110, width: 90, height: 90, background: '#5F7F9A', border: '10px solid #fff', borderRadius: 6}} />
						<div style={{position: 'absolute', right: 34, top: 110, width: 90, height: 90, background: '#5F7F9A', border: '10px solid #fff', borderRadius: 6}} />
						<div style={{position: 'absolute', left: h.w / 2 - 50, bottom: 0, width: 100, height: 200, background: h.door, borderRadius: '10px 10px 0 0'}} />
						<div style={{position: 'absolute', left: h.w / 2 + 28, bottom: 90, width: 12, height: 12, borderRadius: 6, background: COLORS.gold}} />
						{/* pot tanaman */}
						<div style={{position: 'absolute', left: 14, bottom: 0, width: 50, height: 44, background: '#B5652E', borderRadius: '0 0 10px 10px'}} />
						<div style={{position: 'absolute', left: 4, bottom: 36, width: 70, height: 60, background: '#3FA35A', borderRadius: '50%'}} />
					</div>
				);
			})}
			{/* jemuran */}
			<svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
				<path d="M0 520 Q540 600 1080 500" stroke="#333" strokeWidth={3} fill="none" />
				{[120, 260, 420, 700, 860].map((x, i) => {
					const y = 520 + Math.sin((x / 1080) * Math.PI) * 70 - (x > 540 ? (x - 540) * 0.02 : 0);
					const sway = Math.sin(frame * 0.08 + i) * 4;
					const cols = ['#FF7A1A', '#6FC3FF', '#FFD23F', '#E85D75', '#fff'];
					return <rect key={x} x={x} y={y} width={70} height={90} fill={cols[i]} transform={`rotate(${sway} ${x + 35} ${y})`} rx={6} />;
				})}
			</svg>
			{/* jalan gang */}
			<div style={{position: 'absolute', left: 0, top: GROUND_Y, width: W, height: 820, background: 'linear-gradient(180deg, #B9B3A8, #9C968B)'}} />
			<div style={{position: 'absolute', left: 0, top: GROUND_Y, width: W, height: 26, background: '#7D776C'}} />
			{Array.from({length: 18}).map((_, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: random(`pv${i}`) * W,
						top: GROUND_Y + 60 + random(`pvy${i}`) * 700,
						width: 60 + random(`pw${i}`) * 80,
						height: 8,
						borderRadius: 4,
						background: 'rgba(0,0,0,0.08)',
					}}
				/>
			))}
			{showPole ? <Pole frame={frame} posterTilt={posterTilt} /> : null}
		</AbsoluteFill>
	);
};

export const POSTER = {x: 540, y: 650, w: 400, h: 520};

const Pole: React.FC<{frame: number; posterTilt: number}> = ({posterTilt}) => (
	<>
		<svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
			<path d="M0 230 Q300 300 540 250 Q800 200 1080 280" stroke="#222" strokeWidth={4} fill="none" />
			<path d="M0 270 Q300 340 540 290 Q800 240 1080 320" stroke="#222" strokeWidth={4} fill="none" />
		</svg>
		<div style={{position: 'absolute', left: 520, top: 200, width: 40, height: GROUND_Y - 200 + 10, background: 'linear-gradient(90deg, #8F969E, #C9CED6, #8F969E)'}} />
		<div style={{position: 'absolute', left: 470, top: 240, width: 140, height: 18, background: '#6E757D', borderRadius: 4}} />
		<WantedPoster x={POSTER.x} y={POSTER.y} w={POSTER.w} h={POSTER.h} tilt={-3 + posterTilt} />
	</>
);

export const WantedPoster: React.FC<{x: number; y: number; w: number; h: number; tilt?: number}> = ({x, y, w, h, tilt = 0}) => (
	<div
		style={{
			position: 'absolute',
			left: x - w / 2,
			top: y,
			width: w,
			height: h,
			background: 'linear-gradient(180deg, #F6E7C1, #E9D3A0)',
			border: '6px solid #7A5A2A',
			boxShadow: '0 10px 0 rgba(0,0,0,0.25)',
			transform: `rotate(${tilt}deg)`,
			textAlign: 'center',
			overflow: 'hidden',
		}}
	>
		<div style={{position: 'absolute', left: w / 2 - 16, top: 6, width: 32, height: 14, background: 'rgba(200,200,200,0.8)'}} />
		<div style={{marginTop: 22, fontFamily: TITLE_FONT, fontSize: 92, lineHeight: 1, color: '#C62828', letterSpacing: 4}}>DICARI</div>
		<div style={{position: 'relative', width: 230, height: 250, margin: '6px auto 0', background: '#D9C08A', border: '5px solid #5E452A'}}>
			<Fish x={115} y={250} scale={0.85} mouth="smirk" squint={0.5} />
		</div>
		<div style={{marginTop: 8, fontFamily: TITLE_FONT, fontSize: 60, lineHeight: 1, color: '#3A2A14'}}>IKAN ASIN</div>
		<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 22, color: '#5E452A', letterSpacing: 1}}>HADIAH: SEPIRING NASI HANGAT</div>
	</div>
);

// ---------------------------------------------------------------------------
// Warung
// ---------------------------------------------------------------------------
export const FRAME = {x: 540, y: 330, w: 380, h: 500};
export const KITCHEN_DOOR = {x: 40, y: 560, w: 230, h: 540};

export const Warung: React.FC<{frame: number; clockSpeed?: number; emptyFrame?: boolean; frameLabel?: string}> = ({
	frame,
	clockSpeed = 1,
	emptyFrame = true,
	frameLabel = 'MONA ASIN',
}) => {
	const hourA = frame * 0.02 * clockSpeed;
	const minA = frame * 0.24 * clockSpeed;
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, #F8E3B0, #F2D08A)'}} />
			<AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(90deg, rgba(160,110,40,0.08) 0 3px, transparent 3px 60px)'}} />
			{/* lampu gantung */}
			<div style={{position: 'absolute', left: 838, top: 0, width: 4, height: 150, background: '#333'}} />
			<div style={{position: 'absolute', left: 790, top: 150, width: 100, height: 50, background: '#2E7D5B', borderRadius: '50px 50px 6px 6px'}} />
			<div
				style={{
					position: 'absolute',
					left: 640,
					top: 140,
					width: 400,
					height: 400,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(255,248,200,0.6) 0%, rgba(255,248,200,0) 60%)',
				}}
			/>
			{/* papan menu */}
			<div
				style={{
					position: 'absolute',
					left: 70,
					top: 230,
					width: 240,
					height: 260,
					background: '#2B3A2F',
					border: '10px solid #8A5A2B',
					borderRadius: 8,
					padding: 14,
					color: '#fff',
					fontFamily: BODY_FONT,
					fontWeight: 800,
					fontSize: 24,
					lineHeight: 1.5,
				}}
			>
				<div style={{fontFamily: TITLE_FONT, fontSize: 40, color: COLORS.gold, textAlign: 'center'}}>MENU</div>
				<div>Nasi ....... 3K</div>
				<div>Tempe ...... 2K</div>
				<div>Telur ...... 4K</div>
				<div style={{color: '#FF8A65'}}>Ikan Asin .. 5K</div>
			</div>
			{/* jam dinding */}
			<svg width={150} height={150} viewBox="-75 -75 150 150" style={{position: 'absolute', left: 860, top: 260}}>
				<circle r={66} fill="#fff" stroke="#5E452A" strokeWidth={10} />
				{Array.from({length: 12}).map((_, i) => (
					<rect key={i} x={-3} y={-56} width={6} height={12} fill="#333" transform={`rotate(${i * 30})`} />
				))}
				<rect x={-4} y={-34} width={8} height={38} rx={4} fill="#222" transform={`rotate(${hourA * 57.3})`} />
				<rect x={-3} y={-52} width={6} height={56} rx={3} fill="#C62828" transform={`rotate(${minA * 57.3})`} />
				<circle r={7} fill="#222" />
			</svg>
			{/* bingkai lukisan */}
			<PaintingFrame empty={emptyFrame} label={frameLabel} />
			{/* pintu dapur */}
			<div
				style={{
					position: 'absolute',
					left: KITCHEN_DOOR.x,
					top: KITCHEN_DOOR.y,
					width: KITCHEN_DOOR.w,
					height: KITCHEN_DOOR.h,
					background: '#6B4226',
					border: '10px solid #4A2C17',
					borderBottom: 'none',
				}}
			>
				<div style={{margin: '30px auto 0', width: 150, background: '#fff', border: '4px solid #333', fontFamily: TITLE_FONT, fontSize: 44, textAlign: 'center'}}>DAPUR</div>
			</div>
			{/* panel kayu bawah */}
			<div style={{position: 'absolute', left: KITCHEN_DOOR.x + KITCHEN_DOOR.w, top: 900, right: 0, height: 200, background: '#B07A45', borderTop: '10px solid #8A5A2B'}} />
			{/* lantai keramik */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 1100,
					width: W,
					height: 820,
					background: '#E9E2D3',
					backgroundImage:
						'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 4px, transparent 4px 135px), repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 4px, transparent 4px 135px)',
				}}
			/>
		</AbsoluteFill>
	);
};

export const PaintingFrame: React.FC<{empty: boolean; label: string}> = ({empty, label}) => {
	const {x, y, w, h} = FRAME;
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: x - w / 2,
					top: y,
					width: w,
					height: h,
					border: '24px solid #C9993D',
					outline: '6px solid #7A5A1E',
					boxShadow: 'inset 0 0 0 6px #7A5A1E, 0 14px 0 rgba(0,0,0,0.2)',
					background: empty ? 'linear-gradient(160deg, #6FB7C9, #A9D9B0 60%, #6FA85A)' : 'linear-gradient(160deg, #6FB7C9, #A9D9B0 60%, #6FA85A)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: x - 120,
					top: y + h + 22,
					width: 240,
					background: '#C9993D',
					border: '4px solid #7A5A1E',
					fontFamily: BODY_FONT,
					fontWeight: 900,
					fontSize: 26,
					textAlign: 'center',
					color: '#3A2A10',
					padding: '4px 0',
				}}
			>
				{label}
			</div>
		</>
	);
};

/** Meja warung (dipakai di Scene 4) */
export const Table: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 620}) => (
	<>
		<div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: 40, background: '#A0662F', borderRadius: 8, border: '5px solid #6B4226'}} />
		<div style={{position: 'absolute', left: x - w / 2 + 30, top: y + 40, width: 28, height: 260, background: '#6B4226'}} />
		<div style={{position: 'absolute', left: x + w / 2 - 58, top: y + 40, width: 28, height: 260, background: '#6B4226'}} />
		{/* piring + gelas teh */}
		<div style={{position: 'absolute', left: x + 140, top: y - 18, width: 120, height: 26, borderRadius: '50%', background: '#fff', border: '4px solid #ccc'}} />
		<div style={{position: 'absolute', left: x - 250, top: y - 80, width: 56, height: 84, background: 'rgba(200,120,40,0.75)', border: '5px solid rgba(255,255,255,0.8)', borderRadius: '6px 6px 12px 12px'}} />
	</>
);

/** Tangan ibu warung dari atas layar */
export const IbuHand: React.FC<{x: number; y: number; grip?: number; rotate?: number}> = ({x, y, grip = 0, rotate = 0}) => (
	<svg
		width={260}
		height={1100}
		viewBox="0 0 260 1100"
		style={{position: 'absolute', left: x - 130, top: y - 1100, overflow: 'visible', transform: `rotate(${rotate}deg)`, transformOrigin: '50% 0%'}}
	>
		<defs>
			<pattern id="batik" width="60" height="60" patternUnits="userSpaceOnUse">
				<rect width="60" height="60" fill="#B5652E" />
				<circle cx="30" cy="30" r="14" fill="none" stroke="#5E2E12" strokeWidth="5" />
				<circle cx="30" cy="30" r="5" fill="#F2C38B" />
				<circle cx="0" cy="0" r="8" fill="#5E2E12" />
				<circle cx="60" cy="60" r="8" fill="#5E2E12" />
			</pattern>
		</defs>
		<path d="M70 0 H190 L180 900 H80 Z" fill="url(#batik)" stroke="#5E2E12" strokeWidth={6} />
		<path d="M86 900 H174 L170 990 H90 Z" fill="#C68A5A" stroke="#8A5A33" strokeWidth={5} />
		{/* telapak + jari */}
		<ellipse cx={130} cy={1030} rx={70} ry={60} fill="#C68A5A" stroke="#8A5A33" strokeWidth={5} />
		{[0, 1, 2, 3].map((i) => (
			<rect
				key={i}
				x={66 + i * 34}
				y={1040}
				width={28}
				height={70 - grip * 30}
				rx={14}
				fill="#C68A5A"
				stroke="#8A5A33"
				strokeWidth={4}
			/>
		))}
		<rect x={44} y={980} width={30} height={74} rx={15} fill="#C68A5A" stroke="#8A5A33" strokeWidth={4} transform={`rotate(${-30 + grip * 30} 60 1000)`} />
	</svg>
);

/** Garis-garis bau (hijau bergelombang) */
export const Stink: React.FC<{frame: number; x: number; y: number; amount: number; spread?: number; drift?: number}> = ({
	frame,
	x,
	y,
	amount,
	spread = 120,
	drift = 0,
}) => {
	if (amount <= 0) return null;
	return (
		<svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
			{Array.from({length: 5}).map((_, i) => {
				const t = ((frame + i * 9) % 45) / 45;
				const ox = (i - 2) * (spread / 2) + drift * t;
				const oy = -t * 260;
				const wav = Array.from({length: 6})
					.map((__, k) => `${k === 0 ? 'M' : 'L'} ${ox + Math.sin(k * 1.3 + frame * 0.2 + i) * 18} ${oy - k * 22}`)
					.join(' ');
				return <path key={i} d={wav} stroke="#7BC74D" strokeWidth={9} fill="none" strokeLinecap="round" opacity={amount * (1 - t) * 0.9} />;
			})}
		</svg>
	);
};
