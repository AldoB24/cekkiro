import React from 'react';

export const Ball: React.FC<{x: number; y: number; r?: number; spin?: number; shadow?: boolean}> = ({
	x,
	y,
	r = 26,
	spin = 0,
	shadow = true,
}) => {
	const pent = (cx: number, cy: number, s: number) => {
		const pts = [0, 1, 2, 3, 4]
			.map((i) => {
				const a = (-90 + i * 72) * (Math.PI / 180);
				return `${cx + Math.cos(a) * s},${cy + Math.sin(a) * s}`;
			})
			.join(' ');
		return <polygon points={pts} fill="#151520" />;
	};
	return (
		<svg
			width={r * 2}
			height={r * 2}
			viewBox="-50 -50 100 100"
			style={{position: 'absolute', left: x - r, top: y - r * 2, overflow: 'visible'}}
		>
			{shadow ? <ellipse cx={0} cy={50} rx={36} ry={8} fill="rgba(0,0,0,0.3)" /> : null}
			<g transform={`rotate(${spin})`}>
				<circle r={48} fill="#fff" stroke="#151520" strokeWidth={4} />
				{pent(0, 0, 16)}
				{pent(0, -40, 12)}
				{pent(38, -12, 12)}
				{pent(24, 34, 12)}
				{pent(-24, 34, 12)}
				{pent(-38, -12, 12)}
			</g>
		</svg>
	);
};
