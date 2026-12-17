import React from 'react';
import {AbsoluteFill, getInputProps, Html5Audio, interpolate, Sequence, staticFile} from 'remotion';
import {DURATION_S, f} from '../lib';
import {Captions} from '../overlays/Captions';
import {EP3_CAPTIONS} from './captions3';
import {E3Scene1, E3Scene2, E3Scene3, E3Scene4, E3Scene5, E3Scene6, E3Scene7, E3Scene8, E3Scene9} from './Scenes3';
import {AMBIENCE3, SFX3} from './sfx3';

const SCENES: [number, number, React.FC][] = [
	[0, 5.9, E3Scene1],
	[5.9, 11.5, E3Scene2],
	[11.5, 18.2, E3Scene3],
	[18.2, 22.95, E3Scene4],
	[22.95, 28.1, E3Scene5],
	[28.1, 33.4, E3Scene6],
	[33.4, 37.75, E3Scene7],
	[37.75, 47.0, E3Scene8],
	[47.0, DURATION_S, E3Scene9],
];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Episode3: React.FC = () => {
	const total = f(DURATION_S);
	const endStart = f(37.75);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{SCENES.map(([from, to, Comp]) => (
				<Sequence key={from} from={f(from)} durationInFrames={f(to) - f(from)} premountFor={15}>
					<Comp />
				</Sequence>
			))}

			<Sequence durationInFrames={f(47.0)}>
				<Captions top={1400} pages={EP3_CAPTIONS} />
			</Sequence>

			{getInputProps().noVo ? null : <Html5Audio src={staticFile('vo3.mp3')} volume={1} />}

			{/* musik seri (tegang -> aksi), lalu musik ceria untuk ending */}
			<Sequence durationInFrames={endStart + 15}>
				<Html5Audio
					src={staticFile('music/comical.mp3')}
					trimBefore={f(60)}
					volume={(fr) => interpolate(fr, [0, 10, f(22.9), f(23.2), endStart - 5, endStart + 15], [0, 0.035, 0.035, 0.06, 0.06, 0], clamp)}
				/>
			</Sequence>
			<Sequence from={endStart}>
				<Html5Audio
					src={staticFile('music/happy.mp3')}
					volume={(fr) => interpolate(fr, [0, 20, f(9), f(9.6), total - endStart - 40, total - endStart], [0, 0.05, 0.05, 0.08, 0.08, 0], clamp)}
				/>
			</Sequence>

			{AMBIENCE3.map((a) => {
				const dur = f(a.to) - f(a.from);
				return (
					<Sequence key={`${a.src}-${a.from}`} from={f(a.from)} durationInFrames={dur}>
						<Html5Audio src={staticFile(`sfx/${a.src}.mp3`)} volume={(fr) => interpolate(fr, [0, 15, dur - 20, dur], [0, a.vol, a.vol, 0], clamp)} />
					</Sequence>
				);
			})}

			{SFX3.map((s, i) => {
				const dur = s.dur ? f(s.dur) : undefined;
				return (
					<Sequence key={i} from={f(s.at)} durationInFrames={dur ?? f(12)}>
						<Html5Audio
							src={staticFile(`sfx/${s.src}.mp3`)}
							volume={(fr) => (dur && s.fadeOut ? interpolate(fr, [dur - f(s.fadeOut), dur], [s.vol, 0], clamp) : s.vol)}
						/>
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};
