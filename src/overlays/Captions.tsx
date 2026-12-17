import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CAPTION_PAGES, Word} from '../data/captions';
import {BODY_FONT} from '../fonts';
import {COLORS} from '../lib';

/** Subtitle ala TikTok: per halaman, kata aktif di-highlight & membesar */
export const Captions: React.FC<{top?: number; pages?: Word[][]}> = ({top = 1400, pages = CAPTION_PAGES}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;

	const idx = pages.findIndex((page, i) => {
		const start = page[0][1] - 0.05;
		const next = pages[i + 1];
		const lastEnd = page[page.length - 1][2];
		const end = next ? Math.min(next[0][1] - 0.05, lastEnd + 0.6) : lastEnd + 0.8;
		return t >= start && t < end;
	});
	if (idx === -1) return null;
	const page = pages[idx];
	const pageStart = Math.round((page[0][1] - 0.05) * fps);
	const pop = spring({frame: frame - pageStart, fps, config: {damping: 12, stiffness: 260}});

	return (
		<div
			style={{
				position: 'absolute',
				left: 70,
				width: 880,
				top,
				display: 'flex',
				flexWrap: 'wrap',
				justifyContent: 'center',
				alignItems: 'center',
				gap: '0 22px',
				transform: `translateY(-50%) scale(${0.7 + 0.3 * pop})`,
			}}
		>
			{page.map(([text, s, e, emph], i) => {
				const active = t >= s && t < Math.max(e, s + 0.12);
				const spoken = t >= s;
				const wPop = spring({frame: frame - Math.round(s * fps), fps, config: {damping: 10, stiffness: 300}});
				const color = active ? COLORS.yellow : emph && spoken ? COLORS.jersey : '#fff';
				return (
					<span
						key={i}
						style={{
							fontFamily: BODY_FONT,
							fontWeight: 900,
							fontSize: 82,
							lineHeight: 1.15,
							color,
							opacity: 1,
							WebkitTextStroke: '14px #000',
							paintOrder: 'stroke fill',
							textShadow: '0 8px 0 rgba(0,0,0,0.6)',
							transform: `scale(${active ? 1 + 0.12 * wPop : 1}) rotate(${active ? -2 : 0}deg)`,
							display: 'inline-block',
						}}
					>
						{text}
					</span>
				);
			})}
		</div>
	);
};
