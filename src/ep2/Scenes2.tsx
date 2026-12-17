import React from 'react';
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cat} from '../characters/Cat';
import {Fish} from '../characters/Fish';
import {Referee} from '../characters/Referee';
import {BODY_FONT, TITLE_FONT} from '../fonts';
import {COLORS, f, shake, tween} from '../lib';
import {Bubble, Flash, LowerThird, Stamp} from '../overlays/Overlays';
import {Camera} from '../world/Stadium';
import {OYEN, TEAM} from '../world/team';
import {Alley, FRAME, GROUND_Y, IbuHand, KITCHEN_DOOR, Stink, Table, Warung} from './World';

const useAbs = (startSec: number) => useCurrentFrame() + f(startSec);
const ease = Easing.inOut(Easing.cubic);
const easeOut = Easing.out(Easing.cubic);

const Whip: React.FC<{children: React.ReactNode; dir?: 1 | -1}> = ({children, dir = 1}) => {
	const lf = useCurrentFrame();
	const blur = tween(lf, [0, 7], [22, 0]);
	const x = tween(lf, [0, 7], [dir * 220, 0], easeOut);
	return (
		<AbsoluteFill style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined, transform: `translateX(${x}px)`}}>{children}</AbsoluteFill>
	);
};

const outline = (px: number) => ({WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as const});

/** Tag kecil keterangan (ala "*fakta") */
const Note: React.FC<{frame: number; at: number; until: number; text: string; top: number; left?: number; rotate?: number; bg?: string}> = ({
	frame,
	at,
	until,
	text,
	top,
	left = 80,
	rotate = -3,
	bg = '#fff',
}) => {
	const {fps} = useVideoConfig();
	if (frame < at || frame > until) return null;
	const s = spring({frame: frame - at, fps, config: {damping: 11, stiffness: 240}});
	return (
		<div
			style={{
				position: 'absolute',
				left,
				top,
				transform: `scale(${s}) rotate(${rotate}deg)`,
				transformOrigin: '0 50%',
				background: bg,
				border: '5px solid #111',
				borderRadius: 14,
				padding: '8px 20px',
				fontFamily: BODY_FONT,
				fontWeight: 900,
				fontSize: 36,
				color: '#111',
				boxShadow: '0 8px 0 rgba(0,0,0,0.35)',
				maxWidth: 900,
			}}
		>
			{text}
		</div>
	);
};

// Formasi detektif membaca poster
const READERS = TEAM.map((c, i) => {
	const back = i < 6;
	const col = back ? i : i - 6;
	return {
		c,
		x: back ? 130 + col * 164 : 210 + col * 165,
		y: back ? 1215 : 1340,
		scale: back ? 0.92 : 1.02,
	};
});

// ---------------------------------------------------------------------------
// SCENE 1 (0–5.9): poster DICARI, 11 kucing detektif membaca, hook title
// ---------------------------------------------------------------------------
const HookTitle2: React.FC<{frame: number; exitAt: number}> = ({frame, exitAt}) => {
	const {fps} = useVideoConfig();
	const s1 = spring({frame, fps, config: {damping: 10, stiffness: 220}});
	const s2 = spring({frame: frame - 5, fps, config: {damping: 11, stiffness: 180}});
	const out = tween(frame, [exitAt, exitAt + 8], [0, 1]);
	return (
		<AbsoluteFill style={{alignItems: 'center', top: 150, opacity: 1 - out, transform: `translateY(${-out * 120}px)`}}>
			<div
				style={{
					background: COLORS.red,
					color: '#fff',
					fontFamily: TITLE_FONT,
					fontSize: 72,
					padding: '2px 34px',
					border: '7px solid #000',
					borderRadius: 16,
					...outline(5),
					letterSpacing: 4,
					transform: `scale(${s1}) rotate(${-4 + (1 - s1) * -30}deg)`,
					boxShadow: '0 8px 0 #000',
				}}
			>
				EPISODE 2
			</div>
			<div
				style={{
					marginTop: 10,
					fontFamily: TITLE_FONT,
					fontSize: 112,
					lineHeight: 0.95,
					textAlign: 'center',
					color: COLORS.gold,
					...outline(14),
					textShadow: '0 10px 0 #000',
					letterSpacing: 3,
					transform: `scale(${1.6 - 0.6 * s2}) rotate(-2deg)`,
					opacity: Math.min(1, s2 * 2),
				}}
			>
				IKAN ASIN
				<br />
				<span style={{color: '#fff'}}>MENYAMAR</span>
			</div>
		</AbsoluteFill>
	);
};

export const E2Scene1: React.FC = () => {
	const af = useAbs(0);
	const {fps} = useVideoConfig();
	// kamera: buka lebar, lalu dorong ke poster saat "buronan nomor satu"
	const push = tween(af, [f(3.5), f(4.3)], [0, 1], ease);
	const zoom = 1.05 + push * 0.55 + tween(af, [0, f(3.5)], [0.08, 0], (t) => t);
	const camY = 1000 - push * 170;
	return (
		<AbsoluteFill>
			<Camera x={540} y={camY} zoom={zoom}>
				<Alley frame={af} posterTilt={af > f(3.64) ? Math.sin((af - f(3.64)) * 0.6) * 3 * Math.max(0, 1 - (af - f(3.64)) / 20) : 0} />
				{READERS.map(({c, x, y, scale}, i) => {
					const s = spring({frame: af - f(0.5) - i * 2, fps, config: {damping: 12, stiffness: 220}});
					if (s <= 0.01) return null;
					return (
						<Cat
							key={c.number}
							x={x}
							y={y}
							scale={scale * s}
							number={c.number}
							fur={c.fur}
							outfit="detective"
							lookY={-1}
							lookX={(540 - x) / 500}
							squint={af > f(3.64) ? 0.55 : 0}
							magnifier={i % 3 === 0}
							armRaise={i % 3 === 0 ? 40 : 0}
						/>
					);
				})}
			</Camera>
			<HookTitle2 frame={af + 15} exitAt={f(3.4) + 15} />
			<Stamp frame={af} at={f(3.64)} until={f(5.8)} text="BURONAN #1" top={300} size={120} rotate={-5} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// SCENE 2 (5.9–13.2): Si Asin menyamar jalan di gang
// ---------------------------------------------------------------------------
export const E2Scene2: React.FC = () => {
	const af = useAbs(5.9);
	const {fps} = useVideoConfig();
	const fishX = tween(af, [f(5.9), f(13.2)], [300, 780], (t) => t);
	const glasses = spring({frame: af - f(6.74), fps, config: {damping: 9, stiffness: 200}});
	const mustache = spring({frame: af - f(8.22), fps, config: {damping: 8, stiffness: 260}});
	const hat = spring({frame: af - f(9.28), fps, config: {damping: 10, stiffness: 200}});
	const proud = af >= f(10.12) && af < f(11.0);
	const stink = tween(af, [f(11.0), f(11.6)], [0, 1]);
	const zoom = tween(af, [f(5.9), f(10.1)], [1.9, 2.2], (t) => t) + (proud ? 0.15 : 0);
	return (
		<Whip>
			<Camera x={fishX} y={GROUND_Y - 160} zoom={zoom}>
				<Alley frame={af} showPole={false} />
				<Stink frame={af} x={fishX} y={GROUND_Y - 200} amount={stink} spread={140} />
				<Fish
					x={fishX}
					y={GROUND_Y + 30}
					frame={af}
					run={proud ? undefined : af * 0.35}
					mouth="smirk"
					glasses={glasses}
					mustache={mustache}
					hat={hat}
					armL={proud ? 60 : 10}
					armR={proud ? 60 : 10}
					rotate={proud ? Math.sin(af * 0.4) * 4 : 0}
				/>
				{/* lalat */}
				{stink > 0
					? [0, 1, 2].map((i) => (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: fishX + Math.cos(af * 0.3 + i * 2.1) * 140 - 8,
									top: GROUND_Y - 260 + Math.sin(af * 0.45 + i * 2.1) * 70,
									width: 16,
									height: 16,
									borderRadius: '50%',
									background: '#222',
									opacity: stink,
									boxShadow: '-8px -6px 0 -3px rgba(200,230,255,0.9), 8px -6px 0 -3px rgba(200,230,255,0.9)',
								}}
							/>
					  ))
					: null}
			</Camera>
			<Note frame={af} at={f(6.74)} until={f(10.0)} text="1. KACAMATA HITAM" top={300} />
			<Note frame={af} at={f(8.22)} until={f(10.0)} text="2. KUMIS PALSU" top={380} />
			<Note frame={af} at={f(9.28)} until={f(10.0)} text="3. TOPI" top={460} />
			<Stamp frame={af} at={f(10.12)} until={f(10.95)} text="SEMPURNA!" bg={COLORS.glove} top={340} size={120} rotate={4} />
			<Stamp frame={af} at={f(12.08)} until={f(13.15)} text="BAU ASIN 100%" bg="#7BC74D" color="#fff" top={340} size={110} rotate={-4} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 3 (13.2–18.95): Si Oyen mengendus
// ---------------------------------------------------------------------------
export const E2Scene3: React.FC = () => {
	const af = useAbs(13.2);
	const sniffing = af >= f(13.82) && af < f(16.9);
	const nose = sniffing ? 1 + Math.abs(Math.sin(af * 0.9)) * 0.5 : 1;
	const squint = tween(af, [f(15.06), f(15.3)], [0, 0.8]);
	const hungry = tween(af, [f(17.9), f(18.2)], [0, 1], Easing.out(Easing.back(3)));
	const zoom = tween(af, [f(13.2), f(16.9)], [2.4, 3.1], (t) => t) + tween(af, [f(18.14), f(18.4)], [0, 0.5], easeOut);
	const headY = 1240 - 230 * 1.05 * 0.68;
	const sh = af >= f(18.14) && af < f(18.6) ? shake(af, 6) : {x: 0, y: 0};
	return (
		<Whip dir={-1}>
			<Camera x={540} y={headY} zoom={zoom} shakeX={sh.x} shakeY={sh.y}>
				<Alley frame={af} showPole={false} />
				<Stink frame={af} x={180} y={headY + 120} amount={tween(af, [f(13.3), f(13.8)], [0, 1])} spread={60} drift={300} />
				<Cat
					x={540}
					y={1240}
					scale={1.05}
					number={7}
					fur={OYEN.fur}
					outfit="detective"
					nose={nose}
					squint={hungry > 0 ? 0 : squint}
					hungry={hungry}
					lookX={-0.8 * (1 - hungry)}
					drool={tween(af, [f(18.2), f(18.9)], [0, 1])}
					magnifier
					armRaise={tween(af, [f(15.06), f(15.4)], [0, 50])}
				/>
			</Camera>
			<LowerThird frame={af} enter={f(13.4)} exit={f(15.0)} title="SI OYEN" subtitle="DETEKTIF HIDUNG TAJAM" color={COLORS.jersey} top={330} />
			<Note frame={af} at={f(15.06)} until={f(16.85)} text="AKURASI HIDUNG: 100%" top={330} bg={COLORS.gold} />
			<Stamp frame={af} at={f(18.14)} until={f(18.9)} text="IKAN!!" bg={COLORS.gold} color="#111" top={340} size={150} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 4 (18.95–25.0): warung, koran terbalik
// ---------------------------------------------------------------------------
const Newspaper: React.FC<{x: number; y: number; w?: number; flip?: number}> = ({x, y, w = 360, flip = 0}) => {
	const h = w * 0.72;
	return (
		<div
			style={{
				position: 'absolute',
				left: x - w / 2,
				top: y,
				width: w,
				height: h,
				background: '#F4F1E8',
				border: '4px solid #888',
				boxShadow: '0 8px 0 rgba(0,0,0,0.2)',
				transform: `rotate(${-2 + flip * 4}deg)`,
				overflow: 'hidden',
			}}
		>
			{/* isi koran TERBALIK */}
			<div style={{transform: 'rotate(180deg)', width: '100%', height: '100%', padding: 12, boxSizing: 'border-box'}}>
				<div style={{fontFamily: TITLE_FONT, fontSize: w * 0.12, lineHeight: 1, color: '#111', textAlign: 'center', borderBottom: '3px solid #111'}}>
					KABAR KUCING
				</div>
				<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: w * 0.075, color: '#C62828', marginTop: 6, lineHeight: 1.05}}>
					BURONAN: IKAN ASIN!
				</div>
				<div style={{display: 'flex', gap: 8, marginTop: 8}}>
					<div style={{width: w * 0.3, height: h * 0.4, background: '#ccc'}} />
					<div style={{flex: 1}}>
						{Array.from({length: 6}).map((_, i) => (
							<div key={i} style={{height: 6, background: '#bbb', marginBottom: 7, width: `${100 - (i % 3) * 12}%`}} />
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export const E2Scene4: React.FC = () => {
	const af = useAbs(18.95);
	const peek = af > f(21.0) ? Math.sin(af * 0.18) * 0.8 : 0;
	const reveal = tween(af, [f(22.76), f(23.2)], [0, 1], ease);
	const zoom = 1.35 + reveal * 0.85;
	const camY = 960 + reveal * -20;
	const camX = 540;
	const paperIn = tween(af, [f(20.94), f(21.3)], [0, 1], Easing.out(Easing.back(1.6)));
	return (
		<Whip>
			<Camera x={camX} y={camY} zoom={zoom}>
				<Warung frame={af} />
				<Fish x={540} y={1060} scale={1.05} frame={af} glasses={1} mustache={1} hat={1} mouth="flat" lookX={peek} armL={30} armR={30} />
				<div style={{opacity: paperIn, transform: `translateY(${(1 - paperIn) * 60}px)`}}>
					<Newspaper x={540} y={855} w={390} flip={Math.sin(af * 0.3) * 0.15} />
				</div>
				<Table x={540} y={1050} />
			</Camera>
			<LowerThird frame={af} enter={f(19.1)} exit={f(20.85)} title="WARUNG BU MEONG" subtitle="TEMPAT PERSEMBUNYIAN" color="#fff" top={330} />
			{reveal > 0.5 ? (
				<>
					<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
						<path d="M840 560 Q900 700 780 820" stroke={COLORS.red} strokeWidth={14} fill="none" strokeLinecap="round" />
						<path d="M760 790 L790 850 L830 800" stroke={COLORS.red} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</>
			) : null}
			<Stamp frame={af} at={f(24.06)} until={f(25.0)} text="TERBALIK!" top={360} size={130} rotate={6} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 5 (25.0–33.0): panik, jadi lukisan, kucing menatap lama
// ---------------------------------------------------------------------------
const frameFishX = FRAME.x;
const frameFishY = FRAME.y + FRAME.h - 30;

const DETECTIVE_LINE = TEAM.map((c, i) => {
	const back = i < 6;
	const col = back ? i : i - 6;
	return {c, x: back ? 200 + col * 135 : 270 + col * 140, y: back ? 1180 : 1265, scale: back ? 0.95 : 1.05};
});

export const E2Scene5: React.FC = () => {
	const af = useAbs(25.0);
	const {fps} = useVideoConfig();
	const jumpT = tween(af, [f(25.88), f(26.4)], [0, 1], easeOut);
	const fishX = 540;
	const fishY = 1060 + (frameFishY - 1060) * jumpT - Math.sin(jumpT * Math.PI) * 140;
	const inFrame = jumpT >= 1;
	const enter = tween(af, [f(25.1), f(28.6)], [0, 1], easeOut);
	const staring = af >= f(28.76);
	const timeSkip = af >= f(31.04);
	const tilt = staring ? Math.sin((af - f(28.76)) * 0.08) * 8 : 0;
	const zoom = staring ? tween(af, [f(28.76), f(32.9)], [1.05, 1.25], (t) => t) : 1.08;
	const shock = af < f(25.9) ? shake(af, 10) : {x: 0, y: 0};
	const panicPop = spring({frame: af - f(25.06), fps, config: {damping: 8}});
	return (
		<Whip dir={-1}>
			<Camera x={540} y={940} zoom={zoom} shakeX={shock.x} shakeY={shock.y}>
				<Warung frame={af} clockSpeed={timeSkip ? 40 : 1} />
				{/* koran jatuh */}
				{af < f(26.6) ? (
					<div style={{position: 'absolute', left: 380, top: 860 + jumpT * 220, width: 300, height: 200, background: '#F4F1E8', border: '4px solid #888', transform: `rotate(${jumpT * 70}deg)`}} />
				) : null}
				<Fish
					x={fishX}
					y={fishY}
					scale={inFrame ? 0.95 : 1}
					frame={af}
					glasses={inFrame ? 0 : 1}
					mustache={inFrame ? 0 : 1}
					hat={inFrame ? 0 : 1}
					mouth={inFrame ? 'smirk' : 'scream'}
					armL={inFrame ? 0 : 80}
					armR={inFrame ? 0 : 80}
					sweat={staring ? tween(af, [f(30.2), f(31.5)], [0, 0.5]) : 0}
					tremble={timeSkip ? 2 : 0}
				/>
				<Table x={540} y={1050} />
				{DETECTIVE_LINE.map(({c, x, y, scale}, i) => {
					const startX = 1300 + i * 90;
					const cx = startX + (x - startX) * enter;
					return (
						<Cat
							key={c.number}
							x={cx}
							y={y}
							scale={scale}
							number={c.number}
							fur={c.fur}
							outfit="detective"
							walk={enter < 1 ? af * 0.45 + i : undefined}
							lookY={-1}
							lookX={(540 - cx) / 600}
							squint={staring ? 0.5 : 0}
							rotate={staring ? tilt * (i % 2 ? 1 : -1) : 0}
							magnifier={i % 3 === 0}
							armRaise={i % 3 === 0 && staring ? 60 : 0}
						/>
					);
				})}
			</Camera>
			{panicPop > 0.01 && af < f(25.85) ? (
				<AbsoluteFill style={{alignItems: 'center', top: 330}}>
					<div style={{fontFamily: TITLE_FONT, fontSize: 170, color: COLORS.red, ...outline(14), transform: `scale(${panicPop}) rotate(-6deg)`}}>PANIK!</div>
				</AbsoluteFill>
			) : null}
			<Note frame={af} at={f(28.26)} until={f(30.9)} text='"MONA ASIN", karya seni' top={320} bg={COLORS.gold} />
			<Stamp frame={af} at={f(31.04)} until={f(32.95)} text="3 JAM KEMUDIAN..." bg="#111" color="#fff" top={320} size={84} rotate={-2} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 6 (33.0–40.3): wasit memeriksa sangat dekat; Si Asin menahan napas
// ---------------------------------------------------------------------------
export const E2Scene6: React.FC = () => {
	const af = useAbs(33.0);
	const approach = tween(af, [f(33.2), f(34.4)], [0, 1], ease);
	const tooClose = tween(af, [f(34.96), f(35.4)], [0, 1], easeOut);
	const hold = tween(af, [f(36.6), f(37.2)], [0, 1]);
	const refScale = 2.3 + approach * 1.0 + tooClose * 0.6;
	const refY = 1990 + (1 - approach) * 260;
	const sweat = tween(af, [f(33.6), f(35.0)], [0.3, 1]);
	return (
		<Whip>
			{/* atas: lukisan close-up */}
			<Camera x={FRAME.x} y={FRAME.y + FRAME.h / 2 + 140} zoom={1.75}>
				<Warung frame={af} />
				<Fish
					x={frameFishX}
					y={frameFishY}
					scale={0.95}
					frame={af}
					mouth={hold > 0 ? 'hold' : 'panic'}
					holdBreath={hold}
					sweat={sweat}
					tremble={3 + tooClose * 4}
					lookX={Math.sin(af * 0.5) * 0.3}
				/>
			</Camera>
			{/* bawah: muka wasit mendekat */}
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, overflow: 'hidden'}}>
				<Referee x={540} y={refY} scale={refScale} lookY={-1} hungry={tooClose} />
			</div>
			<LowerThird frame={af} enter={f(33.2)} exit={f(34.8)} title="PAK MEONG" subtitle="WASIT, KINI PENYIDIK" color="#fff" top={300} />
			<Stamp frame={af} at={f(34.96)} until={f(36.1)} text="TERLALU DEKAT!" top={300} size={110} rotate={-4} />
			<Note frame={af} at={f(37.62)} until={f(40.25)} text="*Fakta: ikan asin tidak bernapas" top={300} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 7 (40.3–48.2): pesanan ikan asin, tangan ibu warung mengambil Si Asin
// ---------------------------------------------------------------------------
export const E2Scene7: React.FC = () => {
	const af = useAbs(40.3);
	const {fps} = useVideoConfig();
	const bubble = spring({frame: af - f(41.4), fps, config: {damping: 10}});
	const down = tween(af, [f(43.18), f(43.9)], [0, 1], easeOut);
	const up = tween(af, [f(44.2), f(44.8)], [0, 1], ease);
	const carry = tween(af, [f(46.4), f(47.9)], [0, 1], Easing.in(Easing.quad));
	const handTipY = 120 + down * (frameFishY - 300 - 120) - up * 160;
	const grabbed = af >= f(44.1);
	const handX = 640 - carry * 470;
	const fishX = grabbed ? handX - 10 : frameFishX;
	const fishY = grabbed ? handTipY + 235 : frameFishY;
	const gasp = af >= f(45.1);
	return (
		<Whip dir={-1}>
			<Camera x={540} y={930} zoom={1.12}>
				<Warung frame={af} />
				<Fish
					x={fishX}
					y={fishY}
					scale={0.95}
					frame={af}
					mouth={grabbed ? 'scream' : 'hold'}
					holdBreath={grabbed ? 0 : 1}
					sweat={1}
					tremble={grabbed ? 0 : 3}
					rotate={grabbed ? -15 + Math.sin(af * 0.8) * 10 : 0}
					armL={grabbed ? 80 : 0}
					armR={grabbed ? 80 : 0}
				/>
				{af >= f(43.18) ? <IbuHand x={handX} y={handTipY} grip={grabbed ? 1 : 0} /> : null}
				{DETECTIVE_LINE.map(({c, x, y, scale}, i) => (
					<Cat
						key={c.number}
						x={x}
						y={y}
						scale={scale}
						number={c.number}
						fur={c.fur}
						outfit="detective"
						lookY={-1}
						lookX={(fishX - x) / 500}
						hungry={gasp ? 1 : 0.2}
						tongue={gasp ? Math.max(0, Math.sin(af * 0.4 + i)) : 0}
						magnifier={i % 3 === 0}
					/>
				))}
			</Camera>
			{bubble > 0.01 && af < f(43.2) ? (
				<Bubble x={690} y={520} scale={bubble}>
					<span>BU! IKAN ASIN SATU!</span>
				</Bubble>
			) : null}
			<Stamp frame={af} at={f(45.4)} until={f(46.35)} text="BUKAN LUKISAN!" top={320} size={110} rotate={-5} />
			<Stamp frame={af} at={f(47.64)} until={f(48.2)} text="KE DAPUR!" top={320} size={130} rotate={4} bg={COLORS.gold} color="#111" />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 8 (48.2–60): pintu dapur tertutup, kucing menggedor, BERSAMBUNG + CTA
// ---------------------------------------------------------------------------
export const E2Scene8: React.FC = () => {
	const af = useAbs(48.2);
	const {fps} = useVideoConfig();
	const black = tween(af, [f(51.1), f(51.5)], [0, 1]);
	const slamShake = af >= f(48.3) && af < f(48.8) ? shake(af, 14) : {x: 0, y: 0};
	const knock = af > f(48.9) && af < f(51.2) && Math.floor((af - f(48.9)) / 6) % 2 === 0;
	const title = spring({frame: af - f(51.35), fps, config: {damping: 10, stiffness: 200}});
	const cta = spring({frame: af - f(51.96), fps, config: {damping: 10, stiffness: 200}});
	const ep3 = spring({frame: af - f(53.42), fps, config: {damping: 9, stiffness: 240}});
	const bounce = af > f(54.5) ? Math.abs(Math.sin((af - f(54.5)) * 0.25)) * 14 : 0;
	const doorCx = KITCHEN_DOOR.x + KITCHEN_DOOR.w / 2;
	return (
		<AbsoluteFill>
			<Camera x={doorCx + 160} y={KITCHEN_DOOR.y + 380} zoom={1.7} shakeX={slamShake.x + (knock ? 3 : 0)} shakeY={slamShake.y}>
				<Warung frame={af} />
				{/* asap dari bawah pintu */}
				{Array.from({length: 7}).map((_, i) => {
					const t = ((af + i * 8) % 50) / 50;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: KITCHEN_DOOR.x + 20 + i * 30 + Math.sin(af * 0.1 + i) * 20,
								top: KITCHEN_DOOR.y + KITCHEN_DOOR.h - 30 - t * 380,
								width: 60 + t * 80,
								height: 60 + t * 80,
								borderRadius: '50%',
								background: 'rgba(255,255,255,0.75)',
								opacity: (1 - t) * tween(af, [f(48.6), f(49.4)], [0, 1]),
							}}
						/>
					);
				})}
				{TEAM.slice(0, 5).map((c, i) => (
					<Cat
						key={c.number}
						x={KITCHEN_DOOR.x + KITCHEN_DOOR.w + 60 + i * 95}
						y={1150 + (i % 2) * 40}
						scale={0.9}
						number={c.number}
						fur={c.fur}
						outfit="detective"
						flip
						lookX={1}
						angry
						armRaise={knock && i % 2 === 0 ? 70 : 20}
					/>
				))}
			</Camera>
			<Flash frame={af} at={f(48.32)} dur={5} />
			<Stamp frame={af} at={f(50.4)} until={f(51.15)} text="PENGGORENGAN!" top={330} size={110} rotate={-4} bg="#FF7A1A" />
			<AbsoluteFill style={{background: '#000', opacity: black}} />
			{title > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 420}}>
					<div
						style={{
							fontFamily: TITLE_FONT,
							fontSize: 170,
							color: COLORS.gold,
							...outline(10),
							letterSpacing: 6,
							transform: `scale(${title}) rotate(-3deg)`,
						}}
					>
						BERSAMBUNG...
					</div>
					<div style={{marginTop: 30, position: 'relative', width: 300, height: 330, transform: `scale(${title})`}}>
						<Fish x={150} y={320} scale={1.15} frame={af} mouth="scream" sweat={1} tremble={2} armL={80} armR={80} />
					</div>
				</AbsoluteFill>
			) : null}
			{cta > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 1080}}>
					<div style={{transform: `scale(${cta}) translateY(${-bounce}px)`, textAlign: 'center'}}>
						<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 66, color: '#fff', ...outline(10)}}>Selamatkan Si Asin?</div>
						<div
							style={{
								marginTop: 18,
								display: 'inline-block',
								background: COLORS.yellow,
								color: '#111',
								fontFamily: TITLE_FONT,
								fontSize: 92,
								padding: '10px 40px',
								borderRadius: 60,
								border: '6px solid #111',
								boxShadow: '0 10px 0 #111',
							}}
						>
							TULIS DI KOMENTAR!
						</div>
					</div>
				</AbsoluteFill>
			) : null}
			{ep3 > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 1420}}>
					<div
						style={{
							transform: `scale(${ep3}) rotate(2deg)`,
							background: COLORS.red,
							color: '#fff',
							fontFamily: TITLE_FONT,
							fontSize: 70,
							padding: '4px 34px',
							border: '6px solid #fff',
							borderRadius: 16,
							letterSpacing: 4,
						}}
					>
						EPISODE 3 SEGERA
					</div>
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
};
