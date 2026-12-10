import React from 'react';
import {AbsoluteFill, getInputProps, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {AMBIENCE, SFX} from './data/sfx';
import {f, FPS, DURATION_S} from './lib';
import {Captions} from './overlays/Captions';
import {Scoreboard} from './overlays/Overlays';
import {Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8} from './scenes/Scenes';

const SCENES: [number, number, React.FC][] = [
	[0, 4, Scene1],
	[4, 16.3, Scene2],
	[16.3, 24, Scene3],
	[24, 32, Scene4],
	[32, 39.6, Scene5],
	[39.6, 45.4, Scene6],
	[45.4, 51.2, Scene7],
	[51.2, DURATION_S, Scene8],
];

const ScoreboardLayer: React.FC = () => {
	const frame = useCurrentFrame() + f(16.4);
	const t = frame / FPS;
	const stopped = t >= 47.62;
	const matchSeconds = (Math.min(t, 47.62) - 16.36) * 90;
	return (
		<Scoreboard
			frame={frame}
			enter={f(16.4)}
			matchSeconds={Math.max(0, matchSeconds)}
			status={stopped ? 'DIHENTIKAN' : 'LIVE'}
			statusColor={stopped ? '#FF3B3B' : '#E53935'}
		/>
	);
};

export const TikTok: React.FC = () => {
	const total = f(DURATION_S);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{SCENES.map(([from, to, Comp]) => (
				<Sequence key={from} from={f(from)} durationInFrames={f(to) - f(from)} premountFor={15}>
					<Comp />
				</Sequence>
			))}

			<Sequence from={f(16.4)} durationInFrames={f(51.2) - f(16.4)}>
				<ScoreboardLayer />
			</Sequence>

			<Sequence durationInFrames={f(58.05)}>
				<Captions top={1400} />
			</Sequence>

			{/* VO */}
			{getInputProps().noVo ? null : <Html5Audio src={staticFile('vo.mp3')} volume={1} />}

			{/* Musik latar: pelan supaya VO jelas, meredup di ending */}
			<Html5Audio
				src={staticFile('music/comical.mp3')}
				volume={(fr) =>
					interpolate(fr, [0, 10, f(51), f(52), total - 30, total], [0, 0.055, 0.055, 0.03, 0.03, 0], {
						extrapolateLeft: 'clamp',
						extrapolateRight: 'clamp',
					})
				}
			/>

			{AMBIENCE.map((a) => {
				const dur = f(a.to) - f(a.from);
				return (
					<Sequence key={`amb-${a.from}`} from={f(a.from)} durationInFrames={dur}>
						<Html5Audio
							src={staticFile(`sfx/${a.src}.mp3`)}
							volume={(fr) =>
								interpolate(fr, [0, 15, dur - 20, dur], [0, a.vol, a.vol, 0], {
									extrapolateLeft: 'clamp',
									extrapolateRight: 'clamp',
								})
							}
						/>
					</Sequence>
				);
			})}

			{SFX.map((s, i) => {
				const dur = s.dur ? f(s.dur) : undefined;
				return (
					<Sequence key={i} from={f(s.at)} durationInFrames={dur ?? f(12)}>
						<Html5Audio
							src={staticFile(`sfx/${s.src}.mp3`)}
							volume={(fr) =>
								dur && s.fadeOut
									? interpolate(fr, [dur - f(s.fadeOut), dur], [s.vol, 0], {
											extrapolateLeft: 'clamp',
											extrapolateRight: 'clamp',
									  })
									: s.vol
							}
						/>
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};
