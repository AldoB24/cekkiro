import React from 'react';
import {COLORS} from '../lib';

export type FishProps = {
	x: number;
	y: number; // posisi ekor/kaki
	scale?: number;
	/** 0 = mata terbuka, 1 = menyipit tajam */
	squint?: number;
	mouth?: 'smirk' | 'panic' | 'scream' | 'flat' | 'hold';
	/** 0..1 banyaknya keringat */
	sweat?: number;
	/** frame lokal, untuk animasi keringat & lari */
	frame?: number;
	/** sudut lengan (derajat). positif = naik */
	armL?: number;
	armR?: number;
	run?: number; // fase lari (radian)
	rotate?: number;
	flip?: boolean;
	lookX?: number;
	/** 0..1 tiap item penyamaran muncul */
	glasses?: number;
	mustache?: number;
	hat?: number;
	/** 0..1 pipi menggembung + muka memerah */
	holdBreath?: number;
	/** amplitudo gemetar px */
	tremble?: number;
};

export const Fish: React.FC<FishProps> = ({
	x,
	y,
	scale = 1,
	squint = 0,
	mouth = 'smirk',
	sweat = 0,
	frame = 0,
	armL = 0,
	armR = 0,
	run,
	rotate = 0,
	flip = false,
	lookX = 0,
	glasses = 0,
	mustache = 0,
	hat = 0,
	holdBreath = 0,
	tremble = 0,
}) => {
	const tx = tremble ? Math.sin(frame * 2.7) * tremble : 0;
	const w = 200 * scale;
	const h = 270 * scale;
	const running = run !== undefined;
	const bob = running ? -Math.abs(Math.sin(run!)) * 12 : 0;
	const tailL = running ? Math.sin(run!) * 14 : 0;
	const lid = squint * 0.75;

	const drops = [0, 1, 2, 3, 4, 5].slice(0, Math.ceil(sweat * 6));

	return (
		<svg
			width={w}
			height={h}
			viewBox="0 0 200 270"
			style={{
				position: 'absolute',
				left: x - w / 2,
				top: y - h,
				overflow: 'visible',
				transform: `translateX(${tx}px) scaleX(${flip ? -1 : 1}) rotate(${rotate}deg)`,
				transformOrigin: '50% 80%',
			}}
		>
			<defs>
				<linearGradient id="fishBody" x1="0" x2="1" y1="0" y2="0">
					<stop offset="0" stopColor="#A9834B" />
					<stop offset="0.5" stopColor="#D9B97C" />
					<stop offset="1" stopColor="#A9834B" />
				</linearGradient>
			</defs>
			<ellipse cx={100} cy={266} rx={56} ry={9} fill="rgba(0,0,0,0.3)" />
			<g transform={`translate(0 ${bob})`}>
				{/* ekor jadi "kaki" */}
				<path d={`M100 222 L${66 + tailL} 262 L100 248 Z`} fill="#9C7640" stroke="#6E5028" strokeWidth={3} />
				<path d={`M100 222 L${134 - tailL} 262 L100 248 Z`} fill="#9C7640" stroke="#6E5028" strokeWidth={3} />
				{/* sirip punggung */}
				<path
					d="M52 70 L36 84 L50 96 L34 110 L48 122 L34 136 L50 148 L40 162 L58 168 Z"
					fill="#9C7640"
					stroke="#6E5028"
					strokeWidth={3}
				/>
				{/* lengan + sarung tangan */}
				<g transform={`rotate(${-armL} 58 130)`}>
					<path d="M58 130 L22 140" stroke="#9C7640" strokeWidth={10} strokeLinecap="round" />
					<rect x={-6} y={122} width={22} height={28} rx={6} fill="#1E1E2A" />
					<circle cx={-6} cy={136} r={24} fill={COLORS.glove} stroke="#1D9C45" strokeWidth={4} />
					<path d="M-20 124 Q-6 116 8 124" stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
				</g>
				<g transform={`rotate(${armR} 142 130)`}>
					<path d="M142 130 L178 140" stroke="#9C7640" strokeWidth={10} strokeLinecap="round" />
					<rect x={184} y={122} width={22} height={28} rx={6} fill="#1E1E2A" />
					<circle cx={206} cy={136} r={24} fill={COLORS.glove} stroke="#1D9C45" strokeWidth={4} />
					<path d="M192 124 Q206 116 220 124" stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
				</g>
				{/* badan ikan asin (pipih, kering) */}
				<path
					d="M100 10 C150 28 162 120 146 186 C138 214 118 228 100 230 C82 228 62 214 54 186 C38 120 50 28 100 10 Z"
					fill="url(#fishBody)"
					stroke="#6E5028"
					strokeWidth={4}
				/>
				{/* garis-garis kering */}
				<g stroke="#8A6634" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round">
					<path d="M66 120 Q100 108 134 120" />
					<path d="M64 146 Q100 134 136 146" />
					<path d="M68 172 Q100 160 132 172" />
					<path d="M76 198 Q100 188 124 198" />
				</g>
				{/* kristal garam */}
				<g fill="#fff" opacity={0.9}>
					<rect x={78} y={130} width={4} height={4} transform="rotate(20 80 132)" />
					<rect x={118} y={156} width={5} height={5} transform="rotate(40 120 158)" />
					<rect x={90} y={182} width={4} height={4} />
					<rect x={70} y={160} width={3} height={3} />
					<rect x={124} y={128} width={3} height={3} />
					<rect x={104} y={206} width={4} height={4} transform="rotate(15 106 208)" />
				</g>
				{/* insang */}
				<path d="M70 92 Q84 104 76 118" stroke="#6E5028" strokeWidth={3} fill="none" />
				{/* mata */}
				<circle cx={104} cy={58} r={22} fill="#fff" stroke="#6E5028" strokeWidth={3} />
				<circle cx={106 + lookX * 8} cy={60} r={10} fill="#151520" />
				<circle cx={102 + lookX * 8} cy={55} r={3.5} fill="#fff" />
				{lid > 0 ? (
					<>
						<path
							d={`M80 ${58 - 24} H128 V${36 + lid * 44} Q104 ${30 + lid * 40} 80 ${36 + lid * 44} Z`}
							fill="#C9A86C"
							stroke="#6E5028"
							strokeWidth={3}
						/>
						<path
							d={`M80 ${84 - lid * 10} H128 V82 H80 Z`}
							fill="#C9A86C"
							opacity={lid > 0.5 ? 1 : 0}
						/>
					</>
				) : null}
				{/* alis */}
				<path
					d={squint > 0.3 ? 'M80 30 L130 40' : 'M82 28 Q104 20 128 30'}
					stroke="#4A3418"
					strokeWidth={6}
					strokeLinecap="round"
					fill="none"
				/>
				{/* mulut */}
				{mouth === 'smirk' ? (
					<path d="M84 100 Q102 110 120 96" stroke="#4A3418" strokeWidth={4} fill="none" strokeLinecap="round" />
				) : null}
				{mouth === 'flat' ? (
					<path d="M86 102 H118" stroke="#4A3418" strokeWidth={4} fill="none" strokeLinecap="round" />
				) : null}
				{mouth === 'panic' ? (
					<path
						d="M86 104 Q90 96 96 104 Q102 96 108 104 Q114 96 120 104"
						stroke="#4A3418"
						strokeWidth={4}
						fill="none"
						strokeLinecap="round"
					/>
				) : null}
				{mouth === 'scream' ? (
					<>
						<ellipse cx={103} cy={108} rx={18} ry={16} fill="#3A1A12" stroke="#4A3418" strokeWidth={3} />
						<ellipse cx={103} cy={116} rx={10} ry={6} fill="#FF5C86" />
					</>
				) : null}
				{mouth === 'hold' ? (
					<>
						<ellipse cx={86} cy={104} rx={10 + holdBreath * 8} ry={8 + holdBreath * 6} fill="#E0B27A" stroke="#6E5028" strokeWidth={3} />
						<ellipse cx={120} cy={104} rx={10 + holdBreath * 8} ry={8 + holdBreath * 6} fill="#E0B27A" stroke="#6E5028" strokeWidth={3} />
						<path d="M98 104 H108" stroke="#4A3418" strokeWidth={4} strokeLinecap="round" />
					</>
				) : null}
				{holdBreath > 0 ? (
					<path
						d="M100 10 C150 28 162 120 146 186 C138 214 118 228 100 230 C82 228 62 214 54 186 C38 120 50 28 100 10 Z"
						fill="#FF4D4D"
						opacity={holdBreath * 0.35}
					/>
				) : null}
				{/* penyamaran: kumis palsu */}
				{mustache > 0 ? (
					<g transform={`translate(103 92) scale(${mustache}) translate(-103 -92)`}>
						<path
							d="M103 88 C92 80 76 84 70 96 C80 92 90 96 103 96 C116 96 126 92 136 96 C130 84 114 80 103 88 Z"
							fill="#2A1A10"
							stroke="#120A05"
							strokeWidth={2}
						/>
					</g>
				) : null}
				{/* penyamaran: kacamata hitam */}
				{glasses > 0 ? (
					<g transform={`translate(0 ${(1 - glasses) * -60})`} opacity={Math.min(1, glasses * 2)}>
						<path d="M62 52 H148" stroke="#111" strokeWidth={5} />
						<rect x={64} y={46} width={34} height={24} rx={8} fill="#111" />
						<rect x={108} y={44} width={40} height={30} rx={10} fill="#111" />
						<path d="M114 50 L124 50" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
						<path d="M70 51 L78 51" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
					</g>
				) : null}
				{/* penyamaran: topi fedora */}
				{hat > 0 ? (
					<g transform={`translate(0 ${(1 - hat) * -120})`} opacity={Math.min(1, hat * 2)}>
						<path d="M54 30 Q100 18 146 30 L150 38 Q100 28 50 38 Z" fill="#2E2A26" />
						<path d="M70 30 Q72 -6 100 -8 Q128 -6 130 30 Z" fill="#3C3732" stroke="#1E1B18" strokeWidth={3} />
						<path d="M71 22 Q100 14 129 22 L130 30 Q100 22 70 30 Z" fill="#B23A3A" />
						<path d="M100 -8 Q96 4 100 14" stroke="#1E1B18" strokeWidth={2} fill="none" />
					</g>
				) : null}
				{/* keringat */}
				{drops.map((i) => {
					const period = 18;
					const t = ((frame + i * 7) % period) / period;
					const sx = [62, 146, 50, 152, 70, 136][i];
					const sy = [34, 40, 70, 80, 20, 22][i];
					return (
						<path
							key={i}
							d="M0 -12 Q8 0 0 8 Q-8 0 0 -12 Z"
							transform={`translate(${sx + (sx < 100 ? -t * 16 : t * 16)} ${sy + t * 50}) scale(${1.3})`}
							fill="#7FD3FF"
							stroke="#2E9BD6"
							strokeWidth={1.5}
							opacity={1 - t * 0.8}
						/>
					);
				})}
			</g>
		</svg>
	);
};
