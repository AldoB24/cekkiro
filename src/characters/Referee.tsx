import React from 'react';

export type RefereeProps = {
	x: number;
	y: number;
	scale?: number;
	/** 0..1 pipi menggembung saat meniup peluit */
	blow?: number;
	run?: number;
	armsUp?: number; // 0..1
	flip?: boolean;
	rotate?: number;
	hungry?: number;
	lookY?: number;
};

export const Referee: React.FC<RefereeProps> = ({
	x,
	y,
	scale = 1,
	blow = 0,
	run,
	armsUp = 0,
	flip = false,
	rotate = 0,
	hungry = 0,
	lookY = 0,
}) => {
	const ly = lookY * 8;
	const w = 240 * scale;
	const h = 280 * scale;
	const running = run !== undefined;
	const bob = running ? -Math.abs(Math.sin(run!)) * 10 : 0;
	const legA = running ? Math.sin(run!) * 10 : 0;
	const arm = -30 - armsUp * 110 + (running ? Math.sin(run! * 2) * 15 : 0);
	const cheek = 1 + blow * 0.35;

	return (
		<svg
			width={w}
			height={h}
			viewBox="0 0 240 280"
			style={{
				position: 'absolute',
				left: x - w / 2,
				top: y - h,
				overflow: 'visible',
				transform: `scaleX(${flip ? -1 : 1}) rotate(${rotate}deg)`,
				transformOrigin: '50% 100%',
			}}
		>
			<defs>
				<clipPath id="refBody">
					<ellipse cx={120} cy={186} rx={88} ry={72} />
				</clipPath>
			</defs>
			<ellipse cx={120} cy={274} rx={80} ry={10} fill="rgba(0,0,0,0.3)" />
			<g transform={`translate(0 ${bob})`}>
				{/* kaki */}
				<rect x={84} y={238} width={24} height={34} rx={10} fill="#8C949E" transform={`translate(0 ${legA})`} />
				<rect x={132} y={238} width={24} height={34} rx={10} fill="#8C949E" transform={`translate(0 ${-legA})`} />
				<rect x={80} y={262} width={32} height={12} rx={6} fill="#151520" transform={`translate(0 ${legA})`} />
				<rect x={128} y={262} width={32} height={12} rx={6} fill="#151520" transform={`translate(0 ${-legA})`} />
				{/* lengan */}
				<g transform={`rotate(${arm} 42 170)`}>
					<path d="M42 170 L6 170" stroke="#fff" strokeWidth={22} strokeLinecap="round" />
					<circle cx={2} cy={170} r={14} fill="#8C949E" />
				</g>
				<g transform={`rotate(${-arm} 198 170)`}>
					<path d="M198 170 L234 170" stroke="#fff" strokeWidth={22} strokeLinecap="round" />
					<circle cx={238} cy={170} r={14} fill="#8C949E" />
				</g>
				{/* badan gendut belang wasit */}
				<g clipPath="url(#refBody)">
					<rect x={20} y={100} width={200} height={170} fill="#fff" />
					{[0, 1, 2, 3, 4, 5, 6].map((i) => (
						<rect key={i} x={36 + i * 26} y={100} width={13} height={170} fill="#151520" />
					))}
				</g>
				<ellipse cx={120} cy={186} rx={88} ry={72} fill="none" stroke="#151520" strokeWidth={4} />
				{/* kepala */}
				<path d="M64 60 L70 4 L104 34 Z" fill="#8C949E" />
				<path d="M176 60 L170 4 L136 34 Z" fill="#8C949E" />
				<path d="M72 46 L75 20 L94 34 Z" fill="#FFB3C1" />
				<path d="M168 46 L165 20 L146 34 Z" fill="#FFB3C1" />
				<ellipse cx={120} cy={76} rx={62} ry={56} fill="#8C949E" />
				<ellipse cx={92} cy={104} rx={18 * cheek} ry={13 * cheek} fill="#A5ACB5" />
				<ellipse cx={148} cy={104} rx={18 * cheek} ry={13 * cheek} fill="#A5ACB5" />
				<ellipse cx={90} cy={104} rx={10} ry={6} fill="#FF9DB0" opacity={0.6} />
				<ellipse cx={150} cy={104} rx={10} ry={6} fill="#FF9DB0" opacity={0.6} />
				{/* mata + kacamata */}
				<circle cx={98} cy={70 + ly} r={7 + hungry * 4} fill="#151520" />
				<circle cx={142} cy={70 + ly} r={7 + hungry * 4} fill="#151520" />
				<circle cx={96} cy={67 + ly} r={2.5 + hungry * 1.5} fill="#fff" />
				<circle cx={140} cy={67 + ly} r={2.5 + hungry * 1.5} fill="#fff" />
				<circle cx={98} cy={70} r={20} fill="rgba(170,220,255,0.35)" stroke="#151520" strokeWidth={5} />
				<circle cx={142} cy={70} r={20} fill="rgba(170,220,255,0.35)" stroke="#151520" strokeWidth={5} />
				<path d="M118 70 H122" stroke="#151520" strokeWidth={5} />
				<path d="M78 66 L62 60 M162 66 L178 60" stroke="#151520" strokeWidth={4} />
				<path d="M90 60 L96 56" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
				<path d="M134 60 L140 56" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
				<path d="M114 92 H126 L120 98 Z" fill="#FF7FA0" />
				{/* peluit */}
				<path d="M120 112 Q150 150 120 178" stroke="#E53935" strokeWidth={3} fill="none" />
				<rect x={110} y={104} width={36} height={14} rx={5} fill="#C9CED6" stroke="#151520" strokeWidth={3} />
				<circle cx={146} cy={111} r={10} fill="#C9CED6" stroke="#151520" strokeWidth={3} />
				{/* kumis */}
				<g stroke="#151520" strokeWidth={2} strokeLinecap="round" opacity={0.7}>
					<path d="M76 100 L44 94" />
					<path d="M76 106 L44 110" />
					<path d="M164 100 L196 94" />
					<path d="M164 106 L196 110" />
				</g>
			</g>
		</svg>
	);
};
