import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Cat} from '../characters/Cat';
import {TITLE_FONT} from '../fonts';
import {W} from '../lib';
import {TEAM} from '../world/team';

export const WOK = {x: 540, y: 1100, w: 600};
export const HANG = {x: 540, fishY: 980};
export const WINDOW = {x: 720, y: 300, w: 300, h: 300};

/** Api kompor di bawah wajan */
export const Flames: React.FC<{frame: number; x: number; y: number; power: number; width?: number}> = ({frame, x, y, power, width = 380}) => {
	if (power <= 0) return null;
	const n = 9;
	return (
		<svg width={width} height={260} viewBox={`0 0 ${width} 260`} style={{position: 'absolute', left: x - width / 2, top: y - 260, overflow: 'visible'}}>
			{Array.from({length: n}).map((_, i) => {
				const cx = (i + 0.5) * (width / n);
				const h = (90 + Math.sin(frame * 0.6 + i * 1.7) * 30 + Math.sin(frame * 1.3 + i) * 15) * power;
				const w = width / n + 10;
				return (
					<g key={i}>
						<path d={`M${cx - w / 2} 260 Q${cx - w / 3} ${260 - h * 0.6} ${cx + Math.sin(frame * 0.4 + i) * 8} ${260 - h} Q${cx + w / 3} ${260 - h * 0.6} ${cx + w / 2} 260 Z`} fill="#FF7A1A" opacity={0.9} />
						<path d={`M${cx - w / 4} 260 Q${cx - w / 6} ${260 - h * 0.4} ${cx} ${260 - h * 0.6} Q${cx + w / 6} ${260 - h * 0.4} ${cx + w / 4} 260 Z`} fill="#FFE066" />
					</g>
				);
			})}
		</svg>
	);
};

/** Wajan + minyak mendidih + asap */
export const Wok: React.FC<{frame: number; x?: number; y?: number; w?: number; boil?: number}> = ({frame, x = WOK.x, y = WOK.y, w = WOK.w, boil = 1}) => {
	const h = w * 0.26;
	return (
		<>
			{/* asap */}
			{Array.from({length: 8}).map((_, i) => {
				const t = ((frame * 0.8 + i * 13) % 80) / 80;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - w * 0.35 + (i / 8) * w * 0.7 + Math.sin(frame * 0.05 + i) * 30 - 50,
							top: y - 60 - t * 520,
							width: 100 + t * 140,
							height: 100 + t * 140,
							borderRadius: '50%',
							background: 'rgba(220,220,230,0.55)',
							opacity: (1 - t) * 0.7 * boil,
							filter: 'blur(6px)',
						}}
					/>
				);
			})}
			<svg width={w + 160} height={h + 60} viewBox={`${-80} -30 ${w + 160} ${h + 60}`} style={{position: 'absolute', left: x - w / 2 - 80, top: y - 30, overflow: 'visible'}}>
				{/* gagang */}
				<rect x={-80} y={4} width={96} height={22} rx={10} fill="#2B1C12" />
				<rect x={w - 16} y={4} width={96} height={22} rx={10} fill="#2B1C12" />
				<path d={`M0 0 Q${w / 2} ${h * 2} ${w} 0 Z`} fill="#2C2F36" stroke="#15171C" strokeWidth={6} />
				<path d={`M30 20 Q${w / 2} ${h * 1.4} ${w - 30} 20`} stroke="#4A4F59" strokeWidth={6} fill="none" opacity={0.6} />
				{/* minyak */}
				<ellipse cx={w / 2} cy={6} rx={w / 2 - 6} ry={22} fill="#E8A72C" stroke="#15171C" strokeWidth={6} />
				<ellipse cx={w / 2} cy={4} rx={w / 2 - 40} ry={12} fill="#FFD36B" opacity={0.6} />
				{Array.from({length: 14}).map((_, i) => {
					const t = ((frame * 1.2 + i * 7) % 16) / 16;
					const bx = 40 + ((i * 97) % (w - 80));
					const by = 6 + ((i * 31) % 14) - 7;
					return <circle key={i} cx={bx} cy={by - t * 10} r={(4 + t * 9) * boil} fill="none" stroke="#FFF3C4" strokeWidth={3} opacity={(1 - t) * boil} />;
				})}
			</svg>
		</>
	);
};

/** Rak gantung panci & sendok */
export const Rack: React.FC<{frame: number; swing?: number}> = ({frame, swing = 0}) => {
	const items: {x: number; type: 'pan' | 'ladle' | 'spoon' | 'pot'}[] = [
		{x: 150, type: 'pan'},
		{x: 290, type: 'ladle'},
		{x: 380, type: 'spoon'},
		{x: 700, type: 'ladle'},
		{x: 800, type: 'pot'},
		{x: 940, type: 'pan'},
	];
	return (
		<>
			<div style={{position: 'absolute', left: 80, top: 150, width: 920, height: 16, background: '#5A5F69', borderRadius: 8}} />
			{items.map((it, i) => {
				const a = Math.sin(frame * 0.25 + i) * swing;
				return (
					<svg key={i} width={160} height={300} viewBox="-80 0 160 300" style={{position: 'absolute', left: it.x - 80, top: 150, overflow: 'visible', transform: `rotate(${a}deg)`, transformOrigin: '50% 0%'}}>
						<path d="M0 0 V20" stroke="#333" strokeWidth={4} />
						{it.type === 'pan' ? (
							<>
								<rect x={-6} y={18} width={12} height={90} rx={5} fill="#2B1C12" />
								<circle cx={0} cy={160} r={62} fill="#2C2F36" stroke="#15171C" strokeWidth={6} />
								<circle cx={0} cy={160} r={44} fill="#3C414B" />
							</>
						) : null}
						{it.type === 'ladle' ? (
							<>
								<rect x={-5} y={18} width={10} height={150} rx={5} fill="#9AA1AB" />
								<path d="M-34 168 Q0 230 34 168 Z" fill="#9AA1AB" stroke="#5A5F69" strokeWidth={4} />
							</>
						) : null}
						{it.type === 'spoon' ? (
							<>
								<rect x={-5} y={18} width={10} height={130} rx={5} fill="#A0662F" />
								<ellipse cx={0} cy={170} rx={22} ry={32} fill="#A0662F" stroke="#6B4226" strokeWidth={4} />
							</>
						) : null}
						{it.type === 'pot' ? (
							<>
								<path d="M-50 40 H50" stroke="#2B1C12" strokeWidth={8} strokeLinecap="round" />
								<rect x={-56} y={46} width={112} height={90} rx={12} fill="#B5452E" stroke="#6B2318" strokeWidth={6} />
							</>
						) : null}
					</svg>
				);
			})}
		</>
	);
};

/** Dapur remang */
export const Kitchen: React.FC<{frame: number; fire: number; showWindowCats?: number; rackSwing?: number; lightsOn?: number}> = ({
	frame,
	fire,
	showWindowCats = 1,
	rackSwing = 2,
	lightsOn = 0,
}) => {
	const glow = 0.5 + Math.sin(frame * 0.5) * 0.08 + Math.sin(frame * 1.1) * 0.05;
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(180deg, #27303F 0%, #34405A 60%, #2A3142 100%)'}} />
			{/* keramik dinding */}
			<AbsoluteFill
				style={{
					backgroundImage:
						'repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 90px), repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 90px)',
				}}
			/>
			{/* jendela */}
			<KitchenWindow frame={frame} cats={showWindowCats} />
			{/* pintu ke warung */}
			<div style={{position: 'absolute', left: 30, top: 520, width: 200, height: 640, background: '#4A2C17', border: '10px solid #2E1A0C'}}>
				<div style={{margin: '40px auto 0', width: 130, background: '#ddd', border: '4px solid #222', fontFamily: TITLE_FONT, fontSize: 34, textAlign: 'center'}}>WARUNG</div>
			</div>
			<Rack frame={frame} swing={rackSwing} />
			{/* kait & tali */}
			<div style={{position: 'absolute', left: HANG.x - 30, top: 0, width: 60, height: 30, background: '#555', borderRadius: '0 0 10px 10px'}} />
			{/* kompor + meja */}
			<div style={{position: 'absolute', left: 0, top: WOK.y + 120, width: W, height: 800, background: 'linear-gradient(180deg, #4C5566, #3A4150)', borderTop: '14px solid #8F98A6'}} />
			<div style={{position: 'absolute', left: WOK.x - 230, top: WOK.y + 70, width: 460, height: 70, background: '#1E2128', borderRadius: 10}} />
			<Flames frame={frame} x={WOK.x} y={WOK.y + 120} power={fire} width={380} />
			{/* cahaya oranye dari api */}
			<div
				style={{
					position: 'absolute',
					left: WOK.x - 600,
					top: WOK.y - 600,
					width: 1200,
					height: 1200,
					borderRadius: '50%',
					background: 'radial-gradient(circle, rgba(255,140,40,0.45) 0%, rgba(255,140,40,0) 60%)',
					opacity: glow * fire,
					mixBlendMode: 'screen',
				}}
			/>
			<AbsoluteFill style={{background: 'rgba(255,240,200,1)', opacity: lightsOn * 0.12}} />
		</AbsoluteFill>
	);
};

const KitchenWindow: React.FC<{frame: number; cats: number}> = ({frame, cats}) => {
	const {x, y, w, h} = WINDOW;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#0F1A3A', border: '14px solid #6B4226', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 200, top: 30, width: 50, height: 50, borderRadius: '50%', background: '#FFF6C9', boxShadow: '0 0 30px #FFF6C9'}} />
			{/* siluet kucing mengintip */}
			{Array.from({length: 11}).map((_, i) => {
				const row = i < 6 ? 0 : 1;
				const col = row === 0 ? i : i - 6;
				const bx = row === 0 ? 10 + col * 46 : 30 + col * 50;
				const by = h - 40 - (row === 0 ? 70 : 20) + Math.sin(frame * 0.15 + i) * 4;
				const peek = Math.max(0, Math.min(1, cats * 1.4 - i * 0.03));
				return (
					<svg key={i} width={56} height={70} viewBox="0 0 56 70" style={{position: 'absolute', left: bx, top: by + (1 - peek) * 80}}>
						<path d="M6 30 L10 4 L22 18 H34 L46 4 L50 30 Q56 66 28 66 Q0 66 6 30 Z" fill="#05070F" />
						<circle cx={20} cy={36} r={4} fill="#FFE066" />
						<circle cx={36} cy={36} r={4} fill="#FFE066" />
					</svg>
				);
			})}
			<div style={{position: 'absolute', left: w / 2 - 21, top: 0, width: 14, height: h, background: '#6B4226'}} />
			<div style={{position: 'absolute', left: 0, top: h / 2 - 7, width: w, height: 14, background: '#6B4226'}} />
		</div>
	);
};

/** Close-up jendela dari dalam: 11 kucing mengintip */
export const WindowCloseup: React.FC<{
	frame: number;
	hungry: number;
	worried: boolean;
	lookPhase: number;
	question: number;
}> = ({frame, hungry, worried, lookPhase, question}) => {
	return (
		<AbsoluteFill style={{background: '#27303F'}}>
			<AbsoluteFill
				style={{
					backgroundImage:
						'repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 90px), repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 90px)',
				}}
			/>
			<div style={{position: 'absolute', left: 40, top: 220, width: 1000, height: 1100, background: 'linear-gradient(180deg, #0F1A3A, #23305E)', border: '30px solid #6B4226', overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 760, top: 60, width: 110, height: 110, borderRadius: '50%', background: '#FFF6C9', boxShadow: '0 0 60px #FFF6C9'}} />
				{TEAM.map((c, i) => {
					const back = i < 6;
					const col = back ? i : i - 6;
					const x = back ? 80 + col * 168 : 160 + col * 170;
					const y = back ? 860 : 1130;
					// saling pandang: kiri-kanan bergantian
					const dir = (i % 2 === 0 ? 1 : -1) * Math.sign(Math.sin(lookPhase + i * 0.3) || 1);
					return (
						<Cat
							key={c.number}
							x={x}
							y={y + Math.sin(frame * 0.12 + i) * 6}
							scale={back ? 1.3 : 1.5}
							number={c.number}
							fur={c.fur}
							outfit="detective"
							hungry={hungry}
							worried={worried}
							lookX={worried ? dir : 0}
							lookY={worried ? 0 : 0.6}
							drool={worried ? 0 : hungry}
							frame={frame}
						/>
					);
				})}
				{question > 0
					? TEAM.map((c, i) => {
							const back = i < 6;
							const col = back ? i : i - 6;
							const x = back ? 80 + col * 168 : 160 + col * 170;
							const y = back ? 500 : 740;
							const s = Math.max(0, Math.min(1, question * 2 - i * 0.08));
							return (
								<div key={i} style={{position: 'absolute', left: x - 24, top: y - 40 + Math.sin(frame * 0.2 + i) * 6, fontFamily: TITLE_FONT, fontSize: 70, color: '#FFE066', transform: `scale(${s})`, WebkitTextStroke: '5px #000', paintOrder: 'stroke fill'}}>
									?
								</div>
							);
					  })
					: null}
				{/* kusen tengah + kaca */}
				<div style={{position: 'absolute', left: 470, top: 0, width: 30, height: 1100, background: '#6B4226'}} />
				<div style={{position: 'absolute', left: 0, top: 500, width: 1000, height: 30, background: '#6B4226'}} />
				<div style={{position: 'absolute', left: 60, top: 40, width: 40, height: 380, background: 'rgba(255,255,255,0.12)', transform: 'skewX(-20deg)'}} />
			</div>
			{/* ambang jendela menutupi badan kucing */}
			<div style={{position: 'absolute', left: 0, top: 1300, width: W, height: 620, background: 'linear-gradient(180deg, #4C5566, #3A4150)', borderTop: '24px solid #8A5A2B'}} />
		</AbsoluteFill>
	);
};

/** Ibu warung (kerudung, daster batik, spatula) */
export const IbuWarung: React.FC<{x: number; y: number; scale?: number; confused?: number; frame: number}> = ({x, y, scale = 1, confused = 0, frame}) => {
	const w = 260 * scale;
	const h = 520 * scale;
	const tilt = confused ? Math.sin(frame * 0.2) * 6 : 0;
	return (
		<svg width={w} height={h} viewBox="0 0 260 520" style={{position: 'absolute', left: x - w / 2, top: y - h, overflow: 'visible'}}>
			<defs>
				<pattern id="batik3" width="50" height="50" patternUnits="userSpaceOnUse">
					<rect width="50" height="50" fill="#B5652E" />
					<circle cx="25" cy="25" r="12" fill="none" stroke="#5E2E12" strokeWidth="4" />
					<circle cx="25" cy="25" r="4" fill="#F2C38B" />
				</pattern>
			</defs>
			<ellipse cx={130} cy={514} rx={90} ry={10} fill="rgba(0,0,0,0.25)" />
			{/* badan */}
			<path d="M60 200 Q130 170 200 200 L236 500 H24 Z" fill="url(#batik3)" stroke="#5E2E12" strokeWidth={5} />
			<path d="M80 270 H180 L190 470 H70 Z" fill="#F4EFE6" stroke="#B9B0A0" strokeWidth={4} />
			{/* lengan kiri di pinggang */}
			<path d="M66 220 Q20 300 70 330" stroke="#B5652E" strokeWidth={30} fill="none" strokeLinecap="round" />
			{/* lengan kanan + spatula */}
			<g transform={`rotate(${-20 + Math.sin(frame * 0.15) * 6 * confused} 196 220)`}>
				<path d="M196 220 L250 140" stroke="#B5652E" strokeWidth={30} strokeLinecap="round" />
				<circle cx={254} cy={134} r={18} fill="#C68A5A" />
				<rect x={250} y={20} width={10} height={110} rx={5} fill="#6B4226" />
				<rect x={232} y={-30} width={46} height={60} rx={8} fill="#B9BFC8" stroke="#5A5F69" strokeWidth={4} />
				<path d="M244 -20 V20 M255 -20 V20 M266 -20 V20" stroke="#5A5F69" strokeWidth={3} />
			</g>
			{/* kepala + kerudung */}
			<g transform={`rotate(${tilt} 130 150)`}>
				<path d="M60 120 Q60 30 130 26 Q200 30 200 120 Q210 200 130 214 Q50 200 60 120 Z" fill="#8E2C48" />
				<ellipse cx={130} cy={118} rx={50} ry={58} fill="#C68A5A" />
				<path d="M80 80 Q130 50 180 80" stroke="#8E2C48" strokeWidth={16} fill="none" />
				<ellipse cx={110} cy={116} rx={7} ry={9} fill="#2A1A10" />
				<ellipse cx={150} cy={116} rx={7} ry={9} fill="#2A1A10" />
				<path d={confused ? 'M98 98 L120 94 M140 90 L162 100' : 'M98 98 L120 96 M140 96 L162 98'} stroke="#2A1A10" strokeWidth={4} strokeLinecap="round" />
				<path d={confused ? 'M116 150 Q124 144 132 150 Q140 156 146 148' : 'M114 146 Q130 158 146 146'} stroke="#2A1A10" strokeWidth={4} fill="none" strokeLinecap="round" />
				<ellipse cx={100} cy={138} rx={10} ry={6} fill="#E58A8A" opacity={0.5} />
				<ellipse cx={160} cy={138} rx={10} ry={6} fill="#E58A8A" opacity={0.5} />
			</g>
			{confused > 0
				? [0, 1, 2].map((i) => (
						<text
							key={i}
							x={40 + i * 80}
							y={10 - ((frame * 1.5 + i * 15) % 40)}
							fontFamily={TITLE_FONT}
							fontSize={70}
							fill="#FFE066"
							stroke="#000"
							strokeWidth={4}
							paintOrder="stroke"
							opacity={confused}
						>
							?
						</text>
				  ))
				: null}
		</svg>
	);
};
