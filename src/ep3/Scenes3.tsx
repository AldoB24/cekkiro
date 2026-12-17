import React from 'react';
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Ball} from '../characters/Ball';
import {Cat} from '../characters/Cat';
import {Fish} from '../characters/Fish';
import {Referee} from '../characters/Referee';
import {Warung} from '../ep2/World';
import {BODY_FONT, TITLE_FONT} from '../fonts';
import {COLORS, f, shake, tween} from '../lib';
import {Bubble, Flash, LowerThird, SpeedLines, Stamp} from '../overlays/Overlays';
import {Camera, Goal, Stadium} from '../world/Stadium';
import {OYEN, TEAM} from '../world/team';
import {HANG, IbuWarung, Kitchen, Wok, WindowCloseup} from './World3';

const useAbs = (startSec: number) => useCurrentFrame() + f(startSec);
const ease = Easing.inOut(Easing.cubic);
const easeOut = Easing.out(Easing.cubic);
const outline = (px: number) => ({WebkitTextStroke: `${px}px #000`, paintOrder: 'stroke fill' as const});

const Whip: React.FC<{children: React.ReactNode; dir?: 1 | -1}> = ({children, dir = 1}) => {
	const lf = useCurrentFrame();
	const blur = tween(lf, [0, 7], [22, 0]);
	const x = tween(lf, [0, 7], [dir * 220, 0], easeOut);
	return <AbsoluteFill style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined, transform: `translateX(${x}px)`}}>{children}</AbsoluteFill>;
};

/** Ikan asin tergantung tali */
const HangingFish: React.FC<{frame: number; sweat?: number; mouth?: 'panic' | 'scream' | 'flat'; swing?: number; tremble?: number}> = ({
	frame,
	sweat = 0.4,
	mouth = 'panic',
	swing = 3,
	tremble = 0,
}) => {
	const a = Math.sin(frame * 0.08) * swing;
	const scale = 1;
	const top = HANG.fishY - 270 * scale;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${a}deg)`, transformOrigin: `${HANG.x}px 20px`}}>
			<div style={{position: 'absolute', left: HANG.x - 3, top: 20, width: 6, height: top + 20, background: '#D8CFB8'}} />
			<Fish x={HANG.x} y={HANG.fishY} frame={frame} scale={scale} mouth={mouth} sweat={sweat} armL={50} armR={50} tremble={tremble} />
		</div>
	);
};

// ---------------------------------------------------------------------------
// SCENE 1 (0–5.9): dapur remang, wajan mendidih, Si Asin tergantung
// ---------------------------------------------------------------------------
const HookTitle3: React.FC<{frame: number; exitAt: number}> = ({frame, exitAt}) => {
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
					fontSize: 64,
					padding: '2px 30px',
					border: '7px solid #000',
					borderRadius: 16,
					...outline(5),
					letterSpacing: 3,
					transform: `scale(${s1}) rotate(${-4 + (1 - s1) * -30}deg)`,
					boxShadow: '0 8px 0 #000',
				}}
			>
				EPISODE 3 (TAMAT)
			</div>
			<div
				style={{
					marginTop: 10,
					fontFamily: TITLE_FONT,
					fontSize: 116,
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
				MISI
				<br />
				<span style={{color: '#fff'}}>PENYELAMATAN</span>
			</div>
		</AbsoluteFill>
	);
};

export const E3Scene1: React.FC = () => {
	const af = useAbs(0);
	const push = tween(af, [f(3.98), f(4.9)], [0, 1], ease);
	const zoom = 1.02 + push * 0.45;
	const camY = 960 + push * 60;
	return (
		<AbsoluteFill>
			<Camera x={540} y={camY} zoom={zoom}>
				<Kitchen frame={af} fire={0.7} showWindowCats={tween(af, [f(1), f(2.5)], [0, 1])} />
				<HangingFish frame={af} sweat={0.3} mouth="flat" />
				<Wok frame={af} boil={0.8} />
			</Camera>
			<HookTitle3 frame={af + 15} exitAt={f(3.7) + 15} />
			<Stamp frame={af} at={f(4.72)} until={f(5.85)} text="WAJAN PANAS!" top={300} size={120} rotate={-5} bg="#FF7A1A" />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// SCENE 2 (5.9–11.5): close-up keringat, minyak, api, "bukan soal bola"
// ---------------------------------------------------------------------------
export const E3Scene2: React.FC = () => {
	const af = useAbs(5.9);
	const {fps} = useVideoConfig();
	const fire = tween(af, [f(7.22), f(7.6)], [0.6, 1.4], Easing.out(Easing.back(2)));
	const aware = af >= f(8.56);
	const zoom = af < f(8.5) ? tween(af, [f(5.9), f(8.5)], [1.9, 1.7], (t) => t) : tween(af, [f(8.5), f(9)], [1.7, 2.4], easeOut);
	const camY = af < f(8.5) ? 1000 : 820;
	const sh = af >= f(7.22) && af < f(7.8) ? shake(af, 8) : {x: 0, y: 0};
	const thought = spring({frame: af - f(9.74), fps, config: {damping: 10}});
	const cross = tween(af, [f(10.6), f(10.9)], [0, 1], easeOut);
	return (
		<Whip>
			<Camera x={540} y={camY} zoom={zoom} shakeX={sh.x} shakeY={sh.y}>
				<Kitchen frame={af} fire={fire} />
				<HangingFish frame={af} sweat={aware ? 1 : 0.6} mouth={aware ? 'scream' : 'panic'} swing={2} tremble={aware ? 3 : 1} />
				<Wok frame={af} boil={1.2} />
			</Camera>
			{thought > 0.01 ? (
				<Bubble x={640} y={640} scale={thought * 1.3}>
					<span style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 14}}>
						<span style={{position: 'relative', width: 90, height: 90, display: 'inline-block'}}>
							<Ball x={45} y={90} r={42} shadow={false} />
						</span>
						<span>BOLA?</span>
						<svg width={260} height={130} style={{position: 'absolute', left: -20, top: -20}}>
							<path d={`M10 10 L${10 + 240 * cross} ${10 + 110 * cross}`} stroke={COLORS.red} strokeWidth={16} strokeLinecap="round" />
							<path d={`M250 10 L${250 - 240 * cross} ${10 + 110 * cross}`} stroke={COLORS.red} strokeWidth={16} strokeLinecap="round" />
						</svg>
					</span>
				</Bubble>
			) : null}
			<Stamp frame={af} at={f(6.36)} until={f(7.15)} text="MENDIDIH!" top={300} size={120} rotate={4} bg="#E8A72C" color="#fff" />
			<Stamp frame={af} at={f(7.56)} until={f(8.5)} text="API MENYALA!" top={300} size={120} rotate={-4} bg={COLORS.red} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 3 (11.5–18.2): kucing mengintip di jendela, lapar lalu ragu
// ---------------------------------------------------------------------------
export const E3Scene3: React.FC = () => {
	const af = useAbs(11.5);
	const hungry = tween(af, [f(14.68), f(14.95)], [0, 1], Easing.out(Easing.back(3)));
	const worried = af >= f(15.56);
	const question = tween(af, [f(17.42), f(17.9)], [0, 1]);
	const zoom = tween(af, [f(11.5), f(18.2)], [1.0, 1.12], (t) => t);
	return (
		<Whip dir={-1}>
			<Camera x={540} y={900} zoom={zoom}>
				<WindowCloseup frame={af} hungry={worried ? 0.2 : hungry} worried={worried} lookPhase={Math.floor(af / 12)} question={question} />
			</Camera>
			<Stamp frame={af} at={f(12.8)} until={f(14.2)} text="x11" bg="#111" color={COLORS.gold} top={300} size={150} />
			<Stamp frame={af} at={f(14.68)} until={f(15.5)} text="LAPAR!" bg={COLORS.gold} color="#111" top={300} size={140} rotate={5} />
			<Stamp frame={af} at={f(17.42)} until={f(18.15)} text="RAGU..." bg="#6FC3FF" color="#fff" top={300} size={130} rotate={-4} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 4 (18.2–22.95): Oyen teringat -> flashback penyelamatan -> terharu
// ---------------------------------------------------------------------------
const OyenCloseup: React.FC<{frame: number; tears?: number; shout?: number; hungry?: number; jersey?: boolean; bg?: string}> = ({
	frame,
	tears = 0,
	shout = 0,
	hungry = 0,
	jersey = false,
	bg = 'radial-gradient(circle at 50% 40%, #4A5A80, #1B2238)',
}) => (
	<AbsoluteFill style={{background: bg}}>
		<Camera x={540} y={1110} zoom={3.3}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: bg}} />
			<Cat x={540} y={1260} scale={1.05} number={7} fur={OYEN.fur} outfit={jersey ? 'jersey' : 'detective'} tears={tears} shout={shout} hungry={hungry} frame={frame} lookY={-0.3} />
		</Camera>
	</AbsoluteFill>
);

export const E3Scene4: React.FC = () => {
	const af = useAbs(18.2);
	const {fps} = useVideoConfig();
	if (af < f(19.5)) {
		const swirl = tween(af, [f(18.8), f(19.5)], [0, 1]);
		return (
			<Whip>
				<OyenCloseup frame={af} hungry={tween(af, [f(18.5), f(18.8)], [0, 0.8])} />
				{/* pusaran kenangan */}
				<AbsoluteFill style={{opacity: swirl, background: 'radial-gradient(circle, rgba(255,240,200,0) 20%, rgba(255,240,200,0.85) 75%)', transform: `rotate(${af * 4}deg) scale(${1 + swirl})`}} />
				<LowerThird frame={af} enter={f(18.36)} exit={f(19.3)} title="SI OYEN TERINGAT..." color={COLORS.jersey} top={330} />
			</Whip>
		);
	}
	if (af < f(22.0)) {
		// FLASHBACK: penyelamatan heroik di stadion
		const lf = af - f(19.5);
		const contact = f(20.9);
		const dive = tween(af, [f(20.2), contact], [0, 1], easeOut);
		let ballX: number;
		let ballY: number;
		if (af <= contact) {
			const p = tween(af, [f(19.6), contact], [0, 1], easeOut);
			ballX = 600 + 175 * p;
			ballY = 1420 - 515 * p;
		} else {
			const p = tween(af, [contact, f(21.6)], [0, 1], easeOut);
			ballX = 775 + 380 * p;
			ballY = 905 - 520 * p;
		}
		const label = spring({frame: lf, fps, config: {damping: 12}});
		return (
			<AbsoluteFill>
				<AbsoluteFill style={{filter: 'sepia(0.85) contrast(1.05) brightness(1.05)'}}>
					<Camera x={560} y={880} zoom={1.6}>
						<Stadium frame={af} excitement={af > contact ? 1 : 0.6} />
						<Goal />
						<Fish x={540 + dive * 110} y={905 - dive * 25} frame={af} rotate={dive * 70} mouth={af > contact ? 'smirk' : 'scream'} armL={dive * 40} armR={dive * 30} squint={af > contact ? 0.6 : 0} />
						<Ball x={ballX} y={ballY} r={30} spin={af * 25} shadow={af <= contact} />
					</Camera>
				</AbsoluteFill>
				{/* vinyet + goresan film */}
				<AbsoluteFill style={{background: 'radial-gradient(circle, rgba(0,0,0,0) 45%, rgba(40,25,10,0.75) 100%)'}} />
				{[0, 1, 2].map((i) => (
					<div key={i} style={{position: 'absolute', left: ((af * 37 + i * 311) % 1080), top: 0, width: 3, height: 1920, background: 'rgba(255,255,255,0.25)'}} />
				))}
				<Flash frame={af} at={contact} dur={8} />
				<div style={{position: 'absolute', left: 70, top: 300, transform: `scale(${label})`, transformOrigin: '0 50%', fontFamily: TITLE_FONT, fontSize: 70, color: '#FFF1C9', ...outline(8), letterSpacing: 4}}>
					KENANGAN: STADION
				</div>
				<Stamp frame={af} at={contact + 2} until={f(21.95)} text="KIPER TERBAIK!" bg={COLORS.gold} color="#111" top={420} size={110} rotate={-4} />
			</AbsoluteFill>
		);
	}
	// kembali: Oyen terharu
	return (
		<Whip dir={-1}>
			<OyenCloseup frame={af} tears={tween(af, [f(22.0), f(22.4)], [0, 1])} />
			<Stamp frame={af} at={f(22.05)} until={f(22.95)} text="TERHARU..." bg="#6FC3FF" color="#fff" top={330} size={120} rotate={3} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 5 (22.95–28.1): "Tim! Selamatkan kiper kita!", peluit, serbu dapur
// ---------------------------------------------------------------------------
export const E3Scene5: React.FC = () => {
	const af = useAbs(22.95);
	if (af < f(25.0)) {
		const shout = tween(af, [f(23.02), f(23.2)], [0, 1]);
		const sh = af > f(23.64) ? shake(af, 5) : {x: 0, y: 0};
		return (
			<AbsoluteFill style={{transform: `translate(${sh.x}px, ${sh.y}px)`}}>
				<OyenCloseup frame={af} shout={shout} tears={0.5} bg="radial-gradient(circle at 50% 40%, #FF9A3D, #B53A1A)" />
				<SpeedLines frame={af} opacity={0.6} />
				<Stamp frame={af} at={f(23.02)} until={f(23.6)} text="TIM!" top={300} size={170} rotate={-5} />
				<Stamp frame={af} at={f(23.64)} until={f(24.98)} text="SELAMATKAN KIPER KITA!" top={300} size={92} rotate={-3} bg={COLORS.gold} color="#111" />
			</AbsoluteFill>
		);
	}
	// dapur: wasit meniup peluit, kucing menyerbu & bergelantungan
	const blowing = af >= f(25.38) && af < f(26.3);
	const invade = tween(af, [f(26.1), f(27.3)], [0, 1], easeOut);
	const hangers = [
		{x: 150, delay: 0},
		{x: 290, delay: 3},
		{x: 700, delay: 6},
		{x: 800, delay: 9},
		{x: 940, delay: 12},
	];
	return (
		<Whip>
			<Camera x={540} y={960} zoom={1.02}>
				<Kitchen frame={af} fire={1.1} rackSwing={invade * 14} />
				<HangingFish frame={af} sweat={1} mouth="scream" tremble={2} />
				<Wok frame={af} />
				{/* kucing bergelantungan di rak */}
				{hangers.map((h, i) => {
					const s = tween(af, [f(26.3) + h.delay, f(26.3) + h.delay + 8], [0, 1], Easing.out(Easing.back(2)));
					if (s <= 0) return null;
					const c = TEAM[i];
					return (
						<Cat
							key={c.number}
							x={h.x}
							y={170 + 250 * s}
							scale={0.85}
							number={c.number}
							fur={c.fur}
							armRaise={170}
							rotate={Math.sin(af * 0.3 + i) * 18}
							lookX={(540 - h.x) / 400}
							angry
						/>
					);
				})}
				{/* kucing menyerbu lewat pintu */}
				{TEAM.slice(5).map((c, i) => {
					const startX = 100;
					const tx = 230 + i * 110;
					const x = startX + (tx - startX) * invade;
					return <Cat key={c.number} x={x} y={1280 + (i % 2) * 40} scale={0.95} number={c.number} fur={c.fur} walk={invade < 1 ? af * 0.8 + i : undefined} angry lookY={-1} opacity={invade > 0 ? 1 : 0} />;
				})}
				<Referee x={890} y={1320} scale={1.05} blow={blowing ? Math.abs(Math.sin(af * 0.9)) : 0} armsUp={blowing ? 0.6 + 0.4 * Math.sin(af * 0.8) : 0.3} rotate={blowing ? Math.sin(af * 0.7) * 4 : 0} />
			</Camera>
			<Stamp frame={af} at={f(25.38)} until={f(26.25)} text="PRIIIT!" top={300} size={150} rotate={5} bg="#fff" color="#111" />
			<Stamp frame={af} at={f(26.3)} until={f(28.05)} text="OPERASI PENYELAMATAN!" top={560} size={88} rotate={-3} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 6 (28.1–33.4): sundulan maut, melayang slow-mo, ditangkap wasit
// ---------------------------------------------------------------------------
export const E3Scene6: React.FC = () => {
	const af = useAbs(28.1);
	const {fps} = useVideoConfig();
	if (af < f(29.76)) {
		const contact = f(28.9);
		const leap = tween(af, [f(28.1), contact], [0, 1], easeOut);
		const ox = 900 - leap * 300;
		const oy = 1700 - leap * 560;
		const fishUp = tween(af, [contact, f(29.76)], [0, 1], easeOut);
		const sh = af >= contact && af < contact + 12 ? shake(af, 16) : {x: 0, y: 0};
		return (
			<AbsoluteFill style={{filter: af < contact ? 'saturate(0.6)' : undefined}}>
				<Camera x={540} y={900} zoom={1.25} shakeX={sh.x} shakeY={sh.y}>
					<Kitchen frame={af} fire={1.1} rackSwing={10} />
					{af < contact ? (
						<HangingFish frame={af} sweat={1} mouth="scream" swing={1} />
					) : (
						<>
							<div style={{position: 'absolute', left: HANG.x - 3, top: 20, width: 6, height: 500, background: '#D8CFB8'}} />
							<Fish x={HANG.x - fishUp * 400} y={HANG.fishY - fishUp * 500} frame={af} mouth="scream" sweat={1} rotate={-fishUp * 200} armL={80} armR={80} />
						</>
					)}
					<Wok frame={af} />
					<Cat x={ox} y={oy} scale={1.1} number={7} fur={OYEN.fur} rotate={-30 * leap} armRaise={120} lookX={-0.8} lookY={-1} angry />
				</Camera>
				<SpeedLines frame={af} opacity={af < contact ? 0.6 : 0} />
				<Flash frame={af} at={contact} dur={7} />
				<Stamp frame={af} at={f(28.12)} until={f(29.7)} text="SUNDULAN MAUT!" top={300} size={110} rotate={-5} bg={COLORS.jersey} />
			</AbsoluteFill>
		);
	}
	if (af < f(31.6)) {
		// melayang di udara (slow motion)
		const p = tween(af, [f(29.76), f(31.6)], [0, 1], (t) => t);
		const x = 1180 - p * 1280;
		const y = 1150 - Math.sin(p * Math.PI) * 420;
		return (
			<AbsoluteFill style={{background: 'radial-gradient(circle, #FFE9A8 0%, #FFB45A 50%, #E06A2A 100%)'}}>
				<SpeedLines frame={af} opacity={0.8} color="#fff" />
				{[0, 1, 2, 3, 4, 5].map((i) => {
					const t = ((af + i * 6) % 36) / 36;
					return <div key={i} style={{position: 'absolute', left: x + 120 + t * 300, top: y - 160 + (i - 2.5) * 30, width: 160 * (1 - t), height: 10, borderRadius: 5, background: '#fff', opacity: 1 - t}} />;
				})}
				<Fish x={x} y={y} scale={1.5} frame={af} mouth={p > 0.5 ? 'smirk' : 'scream'} rotate={-p * 360} armL={80} armR={80} sweat={0.4} />
				<Stamp frame={af} at={f(30.24)} until={f(31.55)} text="MELAYANG..." top={300} size={120} rotate={3} bg="#fff" color="#111" />
				<div style={{position: 'absolute', left: 70, top: 470, fontFamily: BODY_FONT, fontWeight: 900, fontSize: 40, color: '#fff', ...outline(8)}}>SLOW MOTION x0.25</div>
			</AbsoluteFill>
		);
	}
	// ditangkap wasit
	const catchS = spring({frame: af - f(31.66), fps, config: {damping: 8, stiffness: 180}});
	const fishY = tween(af, [f(31.6), f(31.9)], [400, 1200], Easing.in(Easing.quad));
	return (
		<Whip>
			<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #FFF1C9, #FFC46B 60%, #F28C3A)'}} />
			{catchS > 0.05
				? Array.from({length: 12}).map((_, i) => {
						const a = (i / 12) * Math.PI * 2;
						const r = 300 + catchS * 120;
						return (
							<div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * r - 20, top: 1100 + Math.sin(a) * r - 20, width: 40, height: 40, transform: `rotate(45deg) scale(${catchS})`, background: i % 2 ? '#fff' : COLORS.gold}} />
						);
				  })
				: null}
			<Referee x={540} y={1330} scale={2.0} armsUp={0.15} hungry={0} />
			<Fish x={540} y={fishY} scale={1.1} frame={af} mouth="smirk" armL={60} armR={60} rotate={af > f(31.9) ? 80 : 0} />
			<Stamp frame={af} at={f(32.0)} until={f(33.35)} text="SELAMAT!" top={300} size={160} rotate={-4} bg={COLORS.glove} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 7 (33.4–37.75): kabur bersama, ibu warung bingung
// ---------------------------------------------------------------------------
export const E3Scene7: React.FC = () => {
	const af = useAbs(33.4);
	const p = tween(af, [f(33.5), f(37.7)], [0, 1], (t) => t);
	const runners = [
		{kind: 'fish' as const, off: 0},
		...TEAM.map((c, i) => ({kind: 'cat' as const, c, off: 110 + i * 85})),
		{kind: 'ref' as const, off: 1120},
	];
	const leadX = 300 + p * 1900;
	return (
		<Whip>
			<Camera x={540} y={930} zoom={1.1}>
				<Warung frame={af} frameLabel="(KOSONG)" />
				<IbuWarung x={180} y={1200} scale={1.05} confused={1} frame={af} />
				{runners.map((r, i) => {
					const x = leadX - r.off;
					const y = 1170 + (i % 3) * 35;
					if (x < -150 || x > 1250) return null;
					if (r.kind === 'fish') return <Fish key="fish" x={x} y={y} frame={af} scale={0.9} mouth="smirk" run={af * 0.9} armL={70} armR={70} />;
					if (r.kind === 'ref') return <Referee key="ref" x={x} y={y + 20} scale={0.8} run={af * 0.8} armsUp={0.4} />;
					return <Cat key={r.c.number} x={x} y={y} scale={0.85} number={r.c.number} fur={r.c.fur} walk={af * 0.9 + i} lookX={1} />;
				})}
			</Camera>
			<Stamp frame={af} at={f(33.88)} until={f(35.0)} text="KABUR BERSAMA!" top={300} size={110} rotate={-4} bg={COLORS.glove} />
			<Stamp frame={af} at={f(36.98)} until={f(37.7)} text="SATU TIM!" top={300} size={150} rotate={4} bg={COLORS.jersey} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 8 (37.75–47.0): lapangan senja, Si Asin kiper tetap, Oyen melirik
// ---------------------------------------------------------------------------
const LINEUP = (() => {
	const back = [120, 282, 444, 606, 768, 930];
	const front = [200, 362, 524, 686, 848];
	return TEAM.map((c, i) => ({c, x: i < 6 ? back[i] : front[i - 6], y: i < 6 ? 1150 : 1290, scale: i < 6 ? 0.9 : 1.02}));
})();

export const E3Scene8: React.FC = () => {
	const af = useAbs(37.75);
	const {fps} = useVideoConfig();
	const oyen = LINEUP.find((l) => l.c.number === 7)!;
	const push = tween(af, [f(43.3), f(43.9)], [0, 1], ease);
	const pull = tween(af, [f(45.0), f(45.5)], [0, 1], ease);
	const k = push * (1 - pull);
	const camX = 540 + (oyen.x - 540) * k;
	const camY = 1010 + (oyen.y - 175 - 1010) * k;
	const zoom = 1.08 + k * 1.7;
	const sideEye = af >= f(43.7);
	const thanks = spring({frame: af - f(45.16), fps, config: {damping: 11}});
	const tamat = spring({frame: af - f(37.88), fps, config: {damping: 9, stiffness: 200}});
	const tamatOut = tween(af, [f(38.6), f(38.9)], [1, 0]);
	return (
		<Whip>
			<Camera x={camX} y={camY} zoom={zoom}>
				<Stadium frame={af} excitement={0.6} dusk flashes={false} />
				<Goal />
				<Fish x={540} y={905} frame={af} mouth="smirk" armL={30 + Math.sin(af * 0.2) * 10} armR={30 + Math.sin(af * 0.2) * 10} squint={0} />
				{LINEUP.map(({c, x, y, scale}, i) => {
					const isOyen = c.number === 7;
					return (
						<Cat
							key={c.number}
							x={x}
							y={y + Math.sin(af * 0.2 + i) * 2}
							scale={scale}
							number={c.number}
							fur={c.fur}
							lookY={isOyen && sideEye ? -0.9 : 0}
							lookX={isOyen && sideEye ? 1 : 0}
							squint={isOyen && sideEye ? 0.35 : 0}
							tongue={isOyen && af >= f(44.24) ? Math.max(0, Math.sin((af - f(44.24)) * 0.35)) : 0}
						/>
					);
				})}
			</Camera>
			{tamat > 0.01 && tamatOut > 0 ? (
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<div style={{fontFamily: TITLE_FONT, fontSize: 260, color: COLORS.gold, ...outline(16), transform: `scale(${tamat * tamatOut}) rotate(-4deg)`, textShadow: '0 14px 0 #000'}}>TAMAT</div>
				</AbsoluteFill>
			) : null}
			<LowerThird frame={af} enter={f(39.76)} exit={f(42.2)} title="SI ASIN" subtitle="KIPER TETAP TIM KUCING" color={COLORS.gold} top={300} />
			<Stamp frame={af} at={f(44.24)} until={f(45.1)} text="MASIH MELIRIK..." top={300} size={100} rotate={4} bg={COLORS.jersey} />
			{thanks > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 300}}>
					<div style={{transform: `scale(${thanks}) rotate(-2deg)`, background: '#fff', border: '8px solid #111', borderRadius: 30, padding: '16px 40px', textAlign: 'center', boxShadow: '0 12px 0 #111'}}>
						<div style={{fontFamily: TITLE_FONT, fontSize: 96, color: '#111', lineHeight: 1}}>TERIMA KASIH</div>
						<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 44, color: COLORS.jersey}}>SUDAH MENONTON!</div>
					</div>
				</AbsoluteFill>
			) : null}
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 9 (47–60): kredit pemeran + CTA
// ---------------------------------------------------------------------------
const CREDITS: [string, string, React.ReactNode][] = [
	['SI ASIN', 'Kiper Legenda', <Fish key="f" x={60} y={150} scale={0.5} mouth="smirk" />],
	['SI OYEN', 'Kapten & Penyundul', <Cat key="o" x={60} y={150} scale={0.6} number={7} fur={OYEN.fur} />],
	['PAK MEONG', 'Wasit, Penangkap', <Referee key="r" x={60} y={150} scale={0.48} />],
	['10 KUCING LAIN', 'Lapar (tapi baik)', <Cat key="c" x={60} y={150} scale={0.6} number={9} fur={TEAM[7].fur} />],
	['IBU WARUNG', 'Masih Bingung', <IbuWarung key="i" x={60} y={150} scale={0.27} frame={0} />],
	['WAJAN', 'Tidak Dapat Apa-apa', null],
];

export const E3Scene9: React.FC = () => {
	const af = useAbs(47.0);
	const {fps} = useVideoConfig();
	const scroll = tween(af, [f(47.2), f(55.2)], [1900, -1000], (t) => t);
	const cta = spring({frame: af - f(55.4), fps, config: {damping: 10, stiffness: 200}});
	const bounce = af > f(56.4) ? Math.abs(Math.sin((af - f(56.4)) * 0.25)) * 14 : 0;
	return (
		<Whip>
			<Camera x={540} y={1010} zoom={1.05}>
				<Stadium frame={af} excitement={1} dusk flashes={false} />
				<Goal />
			</Camera>
			<AbsoluteFill style={{background: 'rgba(10,8,30,0.62)'}} />
			<div style={{position: 'absolute', left: 0, width: 1080, top: scroll, textAlign: 'center', opacity: 1 - cta}}>
				<div style={{fontFamily: TITLE_FONT, fontSize: 110, color: COLORS.gold, ...outline(10), letterSpacing: 4}}>PEMERAN</div>
				{CREDITS.map(([name, role, icon]) => (
					<div key={name} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, marginTop: 50}}>
						<div style={{position: 'relative', width: 120, height: 160}}>{icon}</div>
						<div style={{textAlign: 'left', width: 520}}>
							<div style={{fontFamily: TITLE_FONT, fontSize: 74, color: '#fff', lineHeight: 1, ...outline(6)}}>{name}</div>
							<div style={{fontFamily: BODY_FONT, fontWeight: 800, fontSize: 38, color: COLORS.gold}}>{role}</div>
						</div>
					</div>
				))}
				<div style={{marginTop: 90, fontFamily: BODY_FONT, fontWeight: 900, fontSize: 40, color: '#ccc'}}>Tidak ada ikan asin yang digoreng</div>
				<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 40, color: '#ccc'}}>dalam pembuatan video ini.</div>
			</div>
			{cta > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 380}}>
					<div style={{transform: `scale(${cta})`, textAlign: 'center'}}>
						<div style={{fontFamily: TITLE_FONT, fontSize: 220, color: COLORS.gold, ...outline(14), lineHeight: 1, textShadow: '0 12px 0 #000'}}>TAMAT</div>
						<div style={{position: 'relative', width: 360, height: 300, margin: '10px auto 0'}}>
							<Fish x={110} y={290} scale={0.95} mouth="smirk" armL={70} armR={70} />
							<Cat x={260} y={290} scale={1.05} number={7} fur={OYEN.fur} lookX={-1} tongue={0.6} />
						</div>
					</div>
					<div style={{marginTop: 30, transform: `scale(${cta}) translateY(${-bounce}px)`, textAlign: 'center'}}>
						<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 60, color: '#fff', ...outline(10)}}>Mau Si Asin main lagi?</div>
						<div
							style={{
								marginTop: 18,
								display: 'inline-block',
								background: COLORS.yellow,
								color: '#111',
								fontFamily: TITLE_FONT,
								fontSize: 88,
								padding: '10px 40px',
								borderRadius: 60,
								border: '6px solid #111',
								boxShadow: '0 10px 0 #111',
							}}
						>
							FOLLOW & KOMEN!
						</div>
					</div>
				</AbsoluteFill>
			) : null}
		</Whip>
	);
};

