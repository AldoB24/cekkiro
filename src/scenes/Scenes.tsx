import React from 'react';
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Ball} from '../characters/Ball';
import {Cat} from '../characters/Cat';
import {Fish} from '../characters/Fish';
import {Referee} from '../characters/Referee';
import {BODY_FONT, TITLE_FONT} from '../fonts';
import {COLORS, f, shake, tween} from '../lib';
import {Bubble, Flash, HookTitle, LowerThird, SpeedLines, Stamp} from '../overlays/Overlays';
import {Camera, Goal, Stadium} from '../world/Stadium';
import {OYEN, TEAM} from '../world/team';

/** frame absolut (detik video) dari dalam Sequence */
const useAbs = (startSec: number) => useCurrentFrame() + f(startSec);

/** skala perspektif: makin ke atas (jauh) makin kecil */
const pScale = (y: number) => tween(y, [880, 1700], [0.62, 1.18], (t) => t);

/** transisi masuk "whip" singkat */
const Whip: React.FC<{children: React.ReactNode; dir?: 1 | -1}> = ({children, dir = 1}) => {
	const lf = useCurrentFrame();
	const blur = tween(lf, [0, 7], [22, 0]);
	const x = tween(lf, [0, 7], [dir * 220, 0], Easing.out(Easing.cubic));
	return (
		<AbsoluteFill style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined, transform: `translateX(${x}px)`}}>
			{children}
		</AbsoluteFill>
	);
};

const ease = Easing.inOut(Easing.cubic);
const easeOut = Easing.out(Easing.cubic);

// ---------------------------------------------------------------------------
// SCENE 1 (0–4 dtk): stadion malam, 11 kucing line-up, Si Asin di gawang + hook
// ---------------------------------------------------------------------------
export const Scene1: React.FC = () => {
	const af = useAbs(0);
	const {fps} = useVideoConfig();
	const zoom = tween(af, [0, f(4)], [1.2, 1.05], (t) => t);
	return (
		<AbsoluteFill>
			<Camera x={540} y={1010} zoom={zoom}>
				<Stadium frame={af} excitement={1} />
				<Goal />
				<Fish x={540} y={905} frame={af} mouth="smirk" armL={15} armR={15} />
				{TEAM.map((c, i) => {
					const s = spring({frame: af - f(0.6) - i * 3, fps, config: {damping: 11, stiffness: 200}});
					if (s <= 0.01) return null;
					return (
						<Cat
							key={c.number}
							x={c.x}
							y={c.y + Math.sin(af * 0.2 + i) * 2}
							scale={c.scale * s}
							number={c.number}
							fur={c.fur}
							lookY={-0.4}
						/>
					);
				})}
			</Camera>
			<HookTitle frame={af + 20} exitAt={f(3.8) + 20} />
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// SCENE 2 (4–16.3): close-up Si Asin + stats, lalu kucing-kucing menjilat bibir
// ---------------------------------------------------------------------------
const StatChip: React.FC<{frame: number; at: number; until: number; label: string; value: string; left: number}> = ({
	frame,
	at,
	until,
	label,
	value,
	left,
}) => {
	const {fps} = useVideoConfig();
	if (frame < at || frame > until) return null;
	const s = spring({frame: frame - at, fps, config: {damping: 10, stiffness: 240}});
	return (
		<div
			style={{
				position: 'absolute',
				left,
				top: 300,
				transform: `scale(${s}) rotate(${(1 - s) * -20}deg)`,
				background: '#111',
				border: `6px solid ${COLORS.gold}`,
				borderRadius: 20,
				padding: '10px 26px',
				textAlign: 'center',
				boxShadow: '0 10px 0 rgba(0,0,0,0.5)',
			}}
		>
			<div style={{fontFamily: TITLE_FONT, fontSize: 96, lineHeight: 1, color: COLORS.gold}}>{value}</div>
			<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 30, color: '#fff', letterSpacing: 2}}>{label}</div>
		</div>
	);
};

export const Scene2: React.FC = () => {
	const af = useAbs(4);
	const partB = af >= f(13.95);

	if (!partB) {
		const zoom = af < f(4.4) ? tween(af, [f(4), f(4.4)], [1.4, 2.2], easeOut) : tween(af, [f(4.4), f(13.95)], [2.2, 2.55], (t) => t);
		const squint = tween(af, [f(6.85), f(7.15)], [0, 1]);
		const arms = tween(af, [f(11.3), f(11.6)], [15, 70], Easing.out(Easing.back(2)));
		const smugTilt = af > f(11.3) ? Math.sin(af * 0.15) * 3 : 0;
		return (
			<Whip>
				<Camera x={540} y={820} zoom={zoom}>
					<Stadium frame={af} excitement={0.6} />
					<Goal />
					<Fish x={540} y={905} frame={af} squint={squint} mouth="smirk" armL={arms} armR={arms} rotate={smugTilt} />
				</Camera>
				<StatChip frame={af} at={f(8.88)} until={f(13.95)} value="10" label="TAHUN" left={80} />
				<StatChip frame={af} at={f(10.44)} until={f(13.95)} value="0" label="KEBOBOLAN" left={330} />
				<LowerThird frame={af} enter={f(6.85)} exit={f(13.7)} title="SI ASIN" subtitle="KIPER VETERAN (IKAN ASIN)" top={1130} />
			</Whip>
		);
	}

	// Part B: "Eh, ada. Sebelas ekor."
	const zoom = tween(af, [f(13.95), f(16.3)], [1.45, 1.65], (t) => t);
	const hungry = tween(af, [f(14.3), f(14.5)], [0, 1], Easing.out(Easing.back(3)));
	return (
		<Whip dir={-1}>
			<Camera x={540} y={1170} zoom={zoom}>
				<Stadium frame={af} excitement={0.4} />
				<Goal />
				{TEAM.map((c, i) => (
					<Cat
						key={c.number}
						x={c.x}
						y={c.y}
						scale={c.scale}
						number={c.number}
						fur={c.fur}
						hungry={hungry}
						lookY={-0.8}
						lookX={(540 - c.x) / 600}
						tongue={af > f(14.4) ? Math.max(0, Math.sin(af * 0.4 + i * 1.3)) : 0}
						drool={tween(af, [f(15.2), f(16)], [0, 1])}
					/>
				))}
			</Camera>
			<Stamp frame={af} at={f(15.18)} until={f(16.25)} text="x11" bg="#111" color={COLORS.gold} top={430} size={170} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 3 (16.3–24): kick-off, Si Oyen menggiring bola, matanya ke gawang
// ---------------------------------------------------------------------------
export const FIELD_SPOTS = [
	[170, 1250],
	[330, 1170],
	[760, 1180],
	[910, 1260],
	[250, 1440],
	[830, 1420],
	[380, 1560],
	[720, 1580],
	[160, 1660],
	[930, 1650],
] as const;

const oyenPos = (af: number) => {
	const y = tween(af, [f(16.6), f(21.4)], [1620, 1360], (t) => t);
	const x = 540 + Math.sin(Math.max(0, af - f(16.6)) * 0.09) * 90 * tween(af, [f(21.2), f(21.6)], [1, 0.2]);
	return {x, y};
};

export const Scene3: React.FC = () => {
	const af = useAbs(16.3);
	const {fps} = useVideoConfig();
	const o = oyenPos(af);
	const moving = af < f(22.3);
	const oScale = pScale(o.y);
	const faceY = o.y - 165 * oScale;

	const zoomIn = tween(af, [f(21.42), f(21.85)], [0, 1], ease);
	const camX = 540 * (1 - zoomIn) + o.x * zoomIn;
	const camY = (o.y - 200) * (1 - zoomIn) + faceY * zoomIn;
	const zoom = 1.12 + zoomIn * 1.9;

	// bola di kaki Oyen, lalu ditinggal menggelinding
	const leave = tween(af, [f(22.4), f(24)], [0, 1], easeOut);
	const dribble = Math.sin(af * 0.45) * 26;
	const ballX = o.x + dribble * (1 - leave) + leave * 200;
	const ballY = o.y + 10 + leave * 140;

	const hungry = tween(af, [f(22.46), f(22.7)], [0, 1], Easing.out(Easing.back(3)));
	const bubble = spring({frame: af - f(22.6), fps, config: {damping: 10}});

	const others = TEAM.filter((c) => c.number !== 7).map((c, i) => ({c, x: FIELD_SPOTS[i][0], y: FIELD_SPOTS[i][1]}));
	const actors = [
		...others.map(({c, x, y}, i) => ({
			y,
			el: (
				<Cat
					key={c.number}
					x={x + Math.sin(af * 0.05 + i) * 12}
					y={y}
					scale={pScale(y)}
					number={c.number}
					fur={c.fur}
					walk={af * 0.25 + i}
					lookY={-0.6}
					lookX={(540 - x) / 700}
				/>
			),
		})),
		{
			y: o.y,
			el: (
				<Cat
					key="oyen"
					x={o.x}
					y={o.y}
					scale={oScale}
					number={7}
					fur={OYEN.fur}
					walk={moving ? af * 0.4 : undefined}
					lookY={tween(af, [f(21.7), f(21.9)], [0.6, -1])}
					lookX={tween(af, [f(21.7), f(21.9)], [0, (540 - o.x) / 300 + 0.2])}
					hungry={hungry}
					drool={tween(af, [f(23), f(23.8)], [0, 0.9])}
				/>
			),
		},
	].sort((a, b) => a.y - b.y);

	return (
		<Whip>
			<Camera x={camX} y={camY} zoom={zoom}>
				<Stadium frame={af} excitement={tween(af, [f(16.4), f(17)], [0.5, 1])} />
				<Goal />
				<Fish x={540} y={905} frame={af} mouth="smirk" armL={20} armR={20} />
				{actors.map((a) => a.el)}
				<Ball x={ballX} y={ballY} r={22 * oScale} spin={af * 14 + leave * 400} />
			</Camera>
			<LowerThird frame={af} enter={f(19.05)} exit={f(21.3)} title="NO. 7 — SI OYEN" subtitle="KAPTEN TIM KUCING" color={COLORS.jersey} top={360} />
			{bubble > 0.01 ? (
				<Bubble x={700} y={560} scale={bubble}>
					<span style={{display: 'inline-flex', alignItems: 'center', gap: 16}}>
						<span style={{position: 'relative', width: 90, height: 125, display: 'inline-block'}}>
							<Fish x={45} y={122} scale={0.45} mouth="smirk" />
						</span>
						NYAM...
					</span>
				</Bubble>
			) : null}
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 4 (24–32): semua berhenti, bola ditinggal, kucing jalan pelan ke gawang
// ---------------------------------------------------------------------------
export const Scene4: React.FC = () => {
	const af = useAbs(24);
	const freeze = tween(af, [f(24.18), f(24.3), f(24.9), f(25.1)], [0, 1, 1, 0]);
	const walkT = tween(af, [f(25.9), f(29.8)], [0, 1], (t) => t);
	const walking = af >= f(25.9) && af < f(29.8);

	const startOyen = {x: oyenPos(f(24)).x, y: oyenPos(f(24)).y};
	const starts = [
		...TEAM.filter((c) => c.number !== 7).map((c, i) => ({c, x: FIELD_SPOTS[i][0], y: FIELD_SPOTS[i][1]})),
		{c: OYEN, x: startOyen.x, y: startOyen.y},
	];
	const actors = starts
		.map(({c, x, y}, i) => {
			const k = i - 5;
			const tx = 540 + k * 78;
			const ty = 1000 + Math.abs(k) * 16 + (i % 2) * 40;
			const cx = x + (tx - x) * walkT;
			const cy = y + (ty - y) * walkT;
			return {
				y: cy,
				el: (
					<Cat
						key={c.number}
						x={cx}
						y={cy}
						scale={pScale(cy)}
						number={c.number}
						fur={c.fur}
						walk={walking ? af * 0.16 + i : undefined}
						hungry={tween(af, [f(25.5), f(25.9)], [0.3, 1])}
						lookY={-1}
						lookX={(540 - cx) / 500}
						drool={tween(af, [f(26.5), f(28)], [0, 1])}
						tongue={af > f(29.8) ? Math.max(0, Math.sin(af * 0.4 + i)) : 0}
					/>
				),
			};
		})
		.sort((a, b) => a.y - b.y);

	const ballRoll = tween(af, [f(24), f(26.6)], [0, 1], easeOut);
	const camY = tween(af, [f(25.9), f(31.7)], [1280, 1060], ease);
	const zoom = tween(af, [f(25.9), f(31.7)], [1.08, 1.32], ease) + freeze * 0.12;
	const panic = af > f(27.5);

	return (
		<AbsoluteFill style={{filter: freeze > 0 ? `grayscale(${freeze * 0.85}) contrast(${1 + freeze * 0.2})` : undefined}}>
			<Camera x={540} y={camY} zoom={zoom}>
				<Stadium frame={freeze > 0.5 ? f(24.2) : af} excitement={0.25} />
				<Goal />
				<Fish
					x={540}
					y={905}
					frame={af}
					mouth={panic ? 'panic' : 'flat'}
					sweat={tween(af, [f(28.4), f(30)], [0, 0.4])}
					armL={tween(af, [f(26), f(26.4)], [20, 0])}
					armR={tween(af, [f(26), f(26.4)], [20, 0])}
					lookX={Math.sin(af * 0.2) * 0.6}
				/>
				{actors.map((a) => a.el)}
				<Ball x={startOyen.x + 200 + ballRoll * 140} y={startOyen.y + 150 + ballRoll * 90} r={24} spin={ballRoll * 500} />
			</Camera>
			<Stamp frame={af} at={f(30.3)} until={f(31.95)} text="TAKTIK BARU??" bg={COLORS.gold} color="#111" top={1110} rotate={4} />
			{freeze > 0.3 ? (
				<div
					style={{
						position: 'absolute',
						left: 70,
						top: 360,
						fontFamily: BODY_FONT,
						fontWeight: 900,
						fontSize: 44,
						color: '#fff',
						background: COLORS.red,
						padding: '6px 18px',
						borderRadius: 8,
					}}
				>
					|| PAUSE
				</div>
			) : null}
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// SCENE 5 (32–39.6): tendangan, penyelamatan slow-mo, Si Asin berkeringat
// ---------------------------------------------------------------------------
export const Scene5: React.FC = () => {
	const af = useAbs(32);
	const contact = f(33.1);
	const closeUp = af >= f(35.4);

	if (!closeUp) {
		const dive = tween(af, [f(32.35), contact], [0, 1], easeOut);
		const fishX = 540 + dive * 110;
		const fishY = 905 - dive * 25;
		const fishRot = dive * 70;

		let ballX: number;
		let ballY: number;
		let ballOpacity = 1;
		if (af <= contact) {
			const p = tween(af, [f(32), contact], [0, 1], easeOut);
			ballX = 600 + (775 - 600) * p;
			ballY = 1420 + (905 - 1420) * p;
		} else {
			const p = tween(af, [contact, f(33.9)], [0, 1], easeOut);
			ballX = 775 + 380 * p;
			ballY = 905 - 520 * p;
			ballOpacity = 1 - p;
		}
		const slowmo = tween(af, [f(32.2), f(32.4), contact, contact + 3], [0, 1, 1, 0]);
		const sh = af >= contact && af < contact + 14 ? shake(af, 18 * (1 - (af - contact) / 14)) : {x: 0, y: 0};
		return (
			<AbsoluteFill style={{filter: slowmo > 0 ? `saturate(${1 - slowmo * 0.5})` : undefined}}>
				<Camera x={560} y={860} zoom={1.7} shakeX={sh.x} shakeY={sh.y}>
					<Stadium frame={af} excitement={af > contact ? 1 : 0.5} />
					<Goal />
					<Fish
						x={fishX}
						y={fishY}
						frame={af}
						rotate={fishRot}
						mouth={af > contact ? 'smirk' : 'scream'}
						armL={dive * 40}
						armR={dive * 30}
						squint={af > contact ? 0.6 : 0}
					/>
					<div style={{opacity: ballOpacity}}>
						<Ball x={ballX} y={ballY} r={30} spin={af * 25} shadow={af <= contact} />
					</div>
				</Camera>
				<SpeedLines frame={af} opacity={slowmo * 0.8} />
				<Flash frame={af} at={contact} dur={8} />
				<Stamp frame={af} at={contact + 2} until={f(35.3)} text="SAVE!!" bg={COLORS.glove} color="#fff" top={380} size={150} />
			</AbsoluteFill>
		);
	}

	// close-up keringat
	const sweat = tween(af, [f(36.2), f(37.2)], [0, 1]);
	const zoom = tween(af, [f(35.4), f(39.6)], [2.5, 2.8], (t) => t);
	const salt = af >= f(38.7);
	return (
		<Whip>
			<Camera x={540} y={760} zoom={zoom}>
				<Stadium frame={af} excitement={0.7} />
				<Goal />
				<Fish x={540} y={905} frame={af} mouth="panic" sweat={sweat} lookX={Math.sin(af * 0.3) * 0.8} armL={5} armR={5} />
			</Camera>
			{salt
				? [
						[470, 1040],
						[650, 1110],
						[540, 1220],
						[420, 1150],
						[690, 950],
				  ].map(([x, y], i) => {
						const lf = af - f(38.7) - i * 3;
						const s = Math.max(0, Math.sin(Math.min(Math.PI, lf * 0.25)));
						return (
							<svg key={i} width={90} height={90} viewBox="-50 -50 100 100" style={{position: 'absolute', left: x - 45, top: y - 45}}>
								<path
									d="M0 -48 L10 -10 L48 0 L10 10 L0 48 L-10 10 L-48 0 L-10 -10 Z"
									fill="#fff"
									transform={`scale(${s}) rotate(${lf * 6})`}
									style={{filter: 'drop-shadow(0 0 8px #fff)'}}
								/>
							</svg>
						);
				  })
				: null}
			<Stamp frame={af} at={f(38.7)} until={f(39.5)} text="100% GARAM" bg="#fff" color="#111" top={380} size={96} rotate={-4} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 6 (39.6–45.4): kucing menyerbu, Si Asin kabur melewati penonton
// ---------------------------------------------------------------------------
export const Scene6: React.FC = () => {
	const af = useAbs(39.6);
	const {fps} = useVideoConfig();
	const partB = af >= f(41.4);

	if (!partB) {
		const rush = tween(af, [f(39.6), f(41.3)], [0, 1], Easing.in(Easing.quad));
		const jump = tween(af, [f(39.74), f(39.95), f(40.15)], [0, 1, 0]);
		const fishX = tween(af, [f(40.15), f(41.3)], [540, -160], Easing.in(Easing.quad));
		const starts = TEAM.map((c, i) => ({c, x: FIELD_SPOTS[i % 10][0], y: 1450 + (i % 3) * 90}));
		const actors = starts
			.map(({c, x, y}, i) => {
				const tx = 540 + (i - 5) * 70;
				const ty = 1000 + (i % 3) * 30;
				const cx = x + (tx - x) * rush;
				const cy = y + (ty - y) * rush;
				return {
					y: cy,
					el: (
						<Cat key={c.number} x={cx} y={cy} scale={pScale(cy)} number={c.number} fur={c.fur} walk={af * 0.8 + i} hungry={1} angry lookY={-1} />
					),
				};
			})
			.sort((a, b) => a.y - b.y);
		return (
			<Whip>
				<Camera x={540} y={1120} zoom={1.15}>
					<Stadium frame={af} excitement={1} />
					<Goal />
					<Fish x={fishX} y={905 - jump * 120} frame={af} mouth="scream" sweat={1} armL={80} armR={80} run={af > f(40.15) ? af * 0.9 : undefined} />
					{actors.map((a) => a.el)}
				</Camera>
				<Stamp frame={af} at={f(40.65)} until={f(41.35)} text="GAWANG KOSONG!" top={400} rotate={-5} />
			</Whip>
		);
	}

	// Part B: kejar-kejaran di depan tribun penonton
	const fishX = tween(af, [f(41.4), f(45.4)], [1020, 140], (t) => t);
	const camX = fishX + 150;
	const sh = af >= f(43.3) ? shake(af, af >= f(44.66) ? 16 : 9) : {x: 0, y: 0};
	const bubbleS = spring({frame: af - f(44.08), fps, config: {damping: 9}});
	const bubble2 = spring({frame: af - f(44.66), fps, config: {damping: 9}});
	const fishScreenX = 540 + (fishX - camX) * 1.6;
	return (
		<Whip dir={-1}>
			<Camera x={camX} y={760} zoom={1.6} shakeX={sh.x} shakeY={sh.y}>
				<Stadium frame={af} excitement={1} />
				<Fish x={fishX} y={920} frame={af} mouth="scream" sweat={1} armL={85 + Math.sin(af) * 10} armR={85 - Math.sin(af) * 10} run={af * 0.9} />
				{TEAM.map((c, i) => {
					const cx = fishX + 230 + i * 62 + Math.sin(af * 0.3 + i) * 10;
					const cy = 925 + (i % 3) * 22;
					return (
						<Cat key={c.number} x={cx} y={cy} scale={0.78} number={c.number} fur={c.fur} walk={af * 0.9 + i} hungry={1} angry lookX={-1} tongue={0.6} />
					);
				})}
				{/* debu */}
				{Array.from({length: 8}).map((_, i) => {
					const t = ((af + i * 5) % 30) / 30;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: fishX + 260 + i * 70 + t * 60,
								top: 900 - t * 50,
								width: 70 + t * 60,
								height: 70 + t * 60,
								borderRadius: '50%',
								background: 'rgba(230,220,200,0.6)',
								opacity: 1 - t,
							}}
						/>
					);
				})}
			</Camera>
			<Stamp frame={af} at={f(41.64)} until={f(43.2)} text="MELANGGAR ATURAN!" top={380} rotate={-4} size={96} />
			{bubbleS > 0.01 ? (
				<Bubble x={fishScreenX + 60} y={700} scale={bubbleS * (1 + bubble2 * 0.25)}>
					<span style={{color: COLORS.red}}>{af >= f(44.66) ? 'WASIIIT!!' : 'TOLONG!!'}</span>
				</Bubble>
			) : null}
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 7 (45.4–51.2): wasit gendut panik lalu ikut mengejar; semua lapar
// ---------------------------------------------------------------------------
export const Scene7: React.FC = () => {
	const af = useAbs(45.4);
	const partB = af >= f(47.6);

	if (!partB) {
		const blowing = af < f(46.4);
		const runOff = tween(af, [f(46.5), f(47.5)], [0, 1], Easing.in(Easing.quad));
		const x = 540 - runOff * 900;
		return (
			<Whip>
				<Camera x={540} y={1150} zoom={1.5}>
					<Stadium frame={af} excitement={1} />
					<Goal />
					<Referee
						x={x}
						y={1360}
						scale={1.5}
						blow={blowing ? Math.abs(Math.sin(af * 0.9)) : 0}
						armsUp={blowing ? 0.5 + 0.5 * Math.sin(af * 0.8) : 0.6}
						run={af > f(46.4) ? af * 0.9 : undefined}
						flip={af > f(46.4)}
						hungry={tween(af, [f(46.3), f(46.5)], [0, 1])}
						rotate={blowing ? Math.sin(af * 0.7) * 5 : -10}
					/>
				</Camera>
				<LowerThird frame={af} enter={f(45.5)} exit={f(46.5)} title="WASIT" subtitle="PAK MEONG (90 KG)" color="#fff" top={360} />
			</Whip>
		);
	}

	// Part B: kejar-kejaran memutar di lapangan
	const theta0 = (af - f(47.6)) / 30 * 2.1;
	const pos = (th: number) => {
		const x = 540 + Math.cos(th) * 360;
		const y = 1140 + Math.sin(th) * 190;
		return {x, y, flip: Math.sin(th) < 0};
	};
	const fishP = pos(theta0);
	const actors = [
		{
			y: fishP.y,
			el: <Fish key="fish" x={fishP.x} y={fishP.y} scale={pScale(fishP.y) * 0.95} frame={af} mouth="scream" sweat={1} armL={80} armR={80} run={af * 0.9} />,
		},
		...TEAM.map((c, i) => {
			const p = pos(theta0 - 0.45 - i * 0.17);
			return {
				y: p.y,
				el: <Cat key={c.number} x={p.x} y={p.y} scale={pScale(p.y)} number={c.number} fur={c.fur} walk={af * 0.8 + i} hungry={1} tongue={0.7} flip={p.flip} />,
			};
		}),
		(() => {
			const p = pos(theta0 - 0.45 - 11 * 0.17 - 0.3);
			return {
				y: p.y,
				el: <Referee key="ref" x={p.x} y={p.y} scale={pScale(p.y) * 0.8} run={af * 0.8} hungry={1} armsUp={0.7} flip={p.flip} />,
			};
		})(),
	].sort((a, b) => a.y - b.y);

	return (
		<Whip dir={-1}>
			<Camera x={540} y={1180} zoom={1.12}>
				<Stadium frame={af} excitement={1} />
				<Goal />
				{actors.map((a) => a.el)}
			</Camera>
			<Stamp frame={af} at={f(48.4)} until={f(49.85)} text="DIHENTIKAN!" top={380} rotate={-5} />
			<Stamp frame={af} at={f(50.4)} until={f(51.15)} text="LAPAR!" bg={COLORS.gold} color="#111" top={380} rotate={5} size={150} />
		</Whip>
	);
};

// ---------------------------------------------------------------------------
// SCENE 8 (51.2–60): lapangan kosong, skor 0-0, In Memoriam, CTA komentar
// ---------------------------------------------------------------------------
export const Scene8: React.FC = () => {
	const af = useAbs(51.2);
	const {fps} = useVideoConfig();
	const dim = tween(af, [f(51.2), f(53.5)], [0.2, 0.7]);
	const black = tween(af, [f(54.4), f(55)], [0, 1]);
	const zoom = tween(af, [f(51.2), f(55)], [1.25, 1.4], (t) => t);
	const card = spring({frame: af - f(51.3), fps, config: {damping: 13}});
	const s0a = spring({frame: af - f(52.62), fps, config: {damping: 8, stiffness: 260}});
	const s0b = spring({frame: af - f(53.1), fps, config: {damping: 8, stiffness: 260}});
	const portrait = spring({frame: af - f(55.4), fps, config: {damping: 14}});
	const cta = spring({frame: af - f(58.05), fps, config: {damping: 10, stiffness: 200}});
	const ctaBounce = af > f(58.5) ? Math.abs(Math.sin((af - f(58.5)) * 0.25)) * 14 : 0;
	const portraitShift = tween(af, [f(57.9), f(58.3)], [0, -170], ease);

	return (
		<Whip>
			<Camera x={540} y={1450} zoom={zoom}>
				<Stadium frame={af} excitement={0} dim={dim} flashes={false} emptyCrowd={1} />
				<Goal />
				<Ball x={540} y={1650} r={26} />
			</Camera>
			{/* papan skor akhir */}
			<AbsoluteFill style={{alignItems: 'center', top: 470, opacity: 1 - black}}>
				<div
					style={{
						transform: `translateY(${(1 - card) * -500}px)`,
						background: '#111',
						border: `8px solid ${COLORS.gold}`,
						borderRadius: 28,
						padding: '18px 50px 26px',
						textAlign: 'center',
						boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
					}}
				>
					<div style={{fontFamily: BODY_FONT, fontWeight: 900, fontSize: 48, color: '#fff', letterSpacing: 6}}>SKOR AKHIR</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 30, fontFamily: TITLE_FONT, fontSize: 200, lineHeight: 1}}>
						<span style={{color: COLORS.jersey, transform: `scale(${s0a})`, display: 'inline-block'}}>0</span>
						<span style={{color: '#fff'}}>-</span>
						<span style={{color: '#D9B97C', transform: `scale(${s0b})`, display: 'inline-block'}}>0</span>
					</div>
					<div style={{display: 'flex', justifyContent: 'space-between', fontFamily: BODY_FONT, fontWeight: 900, fontSize: 30, color: '#bbb'}}>
						<span>KUCING</span>
						<span>IKAN ASIN</span>
					</div>
				</div>
			</AbsoluteFill>
			<AbsoluteFill style={{background: '#000', opacity: black}} />
			{/* In Memoriam */}
			{portrait > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 380 + portraitShift, opacity: portrait}}>
					<div style={{transform: `scale(${0.8 + 0.2 * portrait})`, textAlign: 'center'}}>
						<div
							style={{
								position: 'relative',
								width: 420,
								height: 480,
								margin: '0 auto',
								border: '16px solid #B8913F',
								outline: '6px solid #6E5028',
								background: 'radial-gradient(circle, #3a3a44, #15151a)',
								filter: 'grayscale(0.85)',
							}}
						>
							<Fish x={210} y={430} scale={1.35} mouth="smirk" armL={15} armR={15} />
						</div>
						<div style={{marginTop: 26, fontFamily: TITLE_FONT, fontSize: 84, color: '#fff', letterSpacing: 4}}>SI ASIN</div>
						<div style={{fontFamily: BODY_FONT, fontWeight: 800, fontSize: 34, color: '#aaa', letterSpacing: 3}}>
							KIPER LEGENDA · BELUM PULANG
						</div>
					</div>
				</AbsoluteFill>
			) : null}
			{/* CTA komentar */}
			{cta > 0.01 ? (
				<AbsoluteFill style={{alignItems: 'center', top: 1060}}>
					<div style={{transform: `scale(${cta}) translateY(${-ctaBounce}px)`, textAlign: 'center'}}>
						<div
							style={{
								fontFamily: BODY_FONT,
								fontWeight: 900,
								fontSize: 66,
								color: '#fff',
								lineHeight: 1.2,
								WebkitTextStroke: '10px #000',
								paintOrder: 'stroke fill',
							}}
						>
							Si Asin selamat gak?
						</div>
						<div
							style={{
								marginTop: 18,
								display: 'inline-flex',
								alignItems: 'center',
								gap: 18,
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
							<svg width={64} height={60} viewBox="0 0 64 60">
								<path d="M8 6 H56 Q62 6 62 12 V38 Q62 44 56 44 H26 L12 56 V44 H8 Q2 44 2 38 V12 Q2 6 8 6 Z" fill="#111" />
								<circle cx={20} cy={25} r={4} fill={COLORS.yellow} />
								<circle cx={32} cy={25} r={4} fill={COLORS.yellow} />
								<circle cx={44} cy={25} r={4} fill={COLORS.yellow} />
							</svg>
							TULIS DI KOMENTAR!
						</div>
					</div>
				</AbsoluteFill>
			) : null}
		</Whip>
	);
};
