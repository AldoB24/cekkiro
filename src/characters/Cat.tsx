import React from 'react';
import {COLORS} from '../lib';
import {BODY_FONT} from '../fonts';

export type Fur = {base: string; stripe?: string; muzzle: string; patch?: string};

export const FURS: Record<string, Fur> = {
	oyen: {base: '#F39C3D', stripe: '#C2661A', muzzle: '#FFE7C7'},
	white: {base: '#F4EFE6', muzzle: '#FFFFFF', patch: '#E0D6C6'},
	grey: {base: '#98A2AE', stripe: '#6E7884', muzzle: '#E6E9EE'},
	black: {base: '#33333D', muzzle: '#55555F'},
	calico: {base: '#F4EFE6', muzzle: '#FFFFFF', patch: '#D9822B'},
	cream: {base: '#EBCB97', stripe: '#C9A06A', muzzle: '#FFF3DD'},
	brown: {base: '#8B5A3C', stripe: '#6A4029', muzzle: '#D8B596'},
};

export type CatProps = {
	x: number;
	y: number; // posisi kaki (bawah tengah)
	scale?: number;
	number: number;
	fur: Fur;
	/** 0 = normal, 1 = mata lapar besar berbinar */
	hungry?: number;
	/** arah lirikan pupil -1..1 */
	lookX?: number;
	lookY?: number;
	/** 0..1 lidah menjulur (jilat bibir) */
	tongue?: number;
	/** fase jalan (radian). undefined = diam */
	walk?: number;
	drool?: number;
	angry?: boolean;
	flip?: boolean;
	rotate?: number;
	opacity?: number;
};

export const Cat: React.FC<CatProps> = ({
	x,
	y,
	scale = 1,
	number,
	fur,
	hungry = 0,
	lookX = 0,
	lookY = 0,
	tongue = 0,
	walk,
	drool = 0,
	angry = false,
	flip = false,
	rotate = 0,
	opacity = 1,
}) => {
	const w = 160 * scale;
	const h = 230 * scale;
	const walking = walk !== undefined;
	const bob = walking ? -Math.abs(Math.sin(walk!)) * 8 : 0;
	const legL = walking ? Math.sin(walk!) * 7 : 0;
	const legR = walking ? -Math.sin(walk!) * 7 : 0;
	const armSwing = walking ? Math.sin(walk!) * 14 : 0;
	const tailSway = Math.sin((walk ?? 0) * 0.7 + number) * 10;

	const eyeRy = 14 + hungry * 6;
	const eyeRx = 12 + hungry * 4;
	const pupilR = 7 + hungry * 5;
	const px = lookX * (eyeRx - pupilR + 1);
	const py = lookY * (eyeRy - pupilR + 1);

	return (
		<svg
			width={w}
			height={h}
			viewBox="0 0 160 230"
			style={{
				position: 'absolute',
				left: x - w / 2,
				top: y - h,
				overflow: 'visible',
				opacity,
				transform: `scaleX(${flip ? -1 : 1}) rotate(${rotate}deg)`,
				transformOrigin: '50% 100%',
			}}
		>
			{/* bayangan */}
			<ellipse cx={80} cy={226} rx={46} ry={8} fill="rgba(0,0,0,0.28)" />
			<g transform={`translate(0 ${bob})`}>
				{/* ekor */}
				<path
					d="M112 178 C150 170 150 120 138 100"
					stroke={fur.base}
					strokeWidth={13}
					strokeLinecap="round"
					fill="none"
					transform={`rotate(${tailSway} 112 178)`}
				/>
				{/* kaki */}
				<g transform={`translate(0 ${legL})`}>
					<rect x={56} y={180} width={18} height={40} rx={8} fill={fur.base} />
					<rect x={56} y={200} width={18} height={14} fill="#fff" />
					<rect x={56} y={204} width={18} height={4} fill={COLORS.jersey} />
					<ellipse cx={65} cy={220} rx={12} ry={6} fill={fur.base} />
				</g>
				<g transform={`translate(0 ${legR})`}>
					<rect x={86} y={180} width={18} height={40} rx={8} fill={fur.base} />
					<rect x={86} y={200} width={18} height={14} fill="#fff" />
					<rect x={86} y={204} width={18} height={4} fill={COLORS.jersey} />
					<ellipse cx={95} cy={220} rx={12} ry={6} fill={fur.base} />
				</g>
				{/* celana */}
				<path d="M50 166 H110 L112 190 H84 L80 182 L76 190 H48 Z" fill="#1E1E2A" />
				{/* lengan */}
				<g transform={`rotate(${armSwing} 46 122)`}>
					<path d="M48 116 L30 150" stroke={COLORS.jersey} strokeWidth={18} strokeLinecap="round" />
					<circle cx={29} cy={156} r={10} fill={fur.base} />
				</g>
				<g transform={`rotate(${-armSwing} 114 122)`}>
					<path d="M112 116 L130 150" stroke={COLORS.jersey} strokeWidth={18} strokeLinecap="round" />
					<circle cx={131} cy={156} r={10} fill={fur.base} />
				</g>
				{/* jersey */}
				<path
					d="M46 116 Q50 106 64 104 H96 Q110 106 114 116 L110 172 H50 Z"
					fill={COLORS.jersey}
					stroke={COLORS.jerseyDark}
					strokeWidth={3}
				/>
				<path d="M66 104 Q80 116 94 104" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
				<rect x={46} y={160} width={68} height={6} fill="#fff" opacity={0.9} />
				<text
					x={80}
					y={152}
					textAnchor="middle"
					fontFamily={BODY_FONT}
					fontWeight={900}
					fontSize={32}
					fill="#fff"
					stroke={COLORS.jerseyDark}
					strokeWidth={2}
				>
					{number}
				</text>
				{/* kepala */}
				<g>
					<path d="M38 52 L44 6 L76 32 Z" fill={fur.base} />
					<path d="M122 52 L116 6 L84 32 Z" fill={fur.base} />
					<path d="M45 42 L48 18 L66 33 Z" fill="#FFB3C1" />
					<path d="M115 42 L112 18 L94 33 Z" fill="#FFB3C1" />
					<circle cx={80} cy={66} r={46} fill={fur.base} />
					{fur.patch ? <path d="M40 54 Q50 24 80 22 Q70 44 72 70 Q52 72 40 54 Z" fill={fur.patch} /> : null}
					{fur.stripe ? (
						<g stroke={fur.stripe} strokeWidth={5} strokeLinecap="round">
							<path d="M80 24 V38" />
							<path d="M68 27 L71 39" />
							<path d="M92 27 L89 39" />
							<path d="M36 70 H46" />
							<path d="M114 70 H124" />
						</g>
					) : null}
					<ellipse cx={80} cy={90} rx={24} ry={15} fill={fur.muzzle} />
					{/* mata */}
					<ellipse cx={61} cy={64} rx={eyeRx} ry={eyeRy} fill="#fff" />
					<ellipse cx={99} cy={64} rx={eyeRx} ry={eyeRy} fill="#fff" />
					<circle cx={61 + px} cy={64 + py} r={pupilR} fill="#151520" />
					<circle cx={99 + px} cy={64 + py} r={pupilR} fill="#151520" />
					<circle cx={58 + px} cy={60 + py} r={2.5 + hungry * 2.5} fill="#fff" />
					<circle cx={96 + px} cy={60 + py} r={2.5 + hungry * 2.5} fill="#fff" />
					{hungry > 0.3 ? (
						<>
							<circle cx={64 + px} cy={68 + py} r={1.5 + hungry} fill="#fff" />
							<circle cx={102 + px} cy={68 + py} r={1.5 + hungry} fill="#fff" />
						</>
					) : null}
					{angry ? (
						<g stroke="#151520" strokeWidth={5} strokeLinecap="round">
							<path d="M48 44 L72 52" />
							<path d="M112 44 L88 52" />
						</g>
					) : null}
					{/* hidung & mulut */}
					<path d="M74 82 H86 L80 89 Z" fill="#FF7FA0" />
					<path
						d="M70 92 Q75 99 80 92 Q85 99 90 92"
						fill="none"
						stroke="#151520"
						strokeWidth={2.5}
						strokeLinecap="round"
					/>
					{tongue > 0 ? (
						<ellipse
							cx={80 + tongue * 9}
							cy={96 + tongue * 4}
							rx={6 + tongue * 2}
							ry={3 + tongue * 6}
							fill="#FF5C86"
							stroke="#C93A63"
							strokeWidth={1.5}
						/>
					) : null}
					{drool > 0 ? (
						<path
							d={`M73 96 Q71 ${100 + drool * 14} 73 ${102 + drool * 18} Q76 ${100 + drool * 14} 74 96 Z`}
							fill="#BDE8FF"
							stroke="#7CC3E8"
							strokeWidth={1}
						/>
					) : null}
					{/* kumis */}
					<g stroke="#151520" strokeWidth={1.8} strokeLinecap="round" opacity={0.75}>
						<path d="M56 88 L28 82" />
						<path d="M56 93 L28 95" />
						<path d="M104 88 L132 82" />
						<path d="M104 93 L132 95" />
					</g>
				</g>
			</g>
		</svg>
	);
};
