import React from 'react';
import {AbsoluteFill, getInputProps, Html5Audio, interpolate, Loop, Sequence, staticFile} from 'remotion';
import {DURATION_S, f} from '../lib';
import {Captions} from '../overlays/Captions';
import {EP2_CAPTIONS} from './captions';
import {E2Scene1, E2Scene2, E2Scene3, E2Scene4, E2Scene5, E2Scene6, E2Scene7, E2Scene8} from './Scenes2';
import {AMBIENCE2, SFX2} from './sfx2';

const SCENES: [number, number, React.FC][] = [
	[0, 5.9, E2Scene1],
	[5.9, 13.2, E2Scene2],
	[13.2, 18.95, E2Scene3],
	[18.95, 25.0, E2Scene4],
	[25.0, 33.0, E2Scene5],
	[33.0, 40.3, E2Scene6],
	[40.3, 48.2, E2Scene7],
	[48.2, DURATION_S, E2Scene8],
];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Episode2: React.FC = () => {
	const total = f(DURATION_S);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			{SCENES.map(([from, to, Comp]) => (
				<Sequence key={from} from={f(from)} durationInFrames={f(to) - f(from)} premountFor={15}>
					<Comp />
				</Sequence>
			))}

			<Sequence durationInFrames={f(51.25)}>
				<Captions top={1400} pages={EP2_CAPTIONS} />
			</Sequence>

			{getInputProps().noVo ? null : <Html5Audio src={staticFile('vo2.mp3')} volume={1} />}

			{/* musik seri yang sama, mulai dari bagian lain lagu */}
			<Html5Audio
				src={staticFile('music/comical.mp3')}
				trimBefore={f(30)}
				volume={(fr) => interpolate(fr, [0, 10, f(48), f(48.6), f(51.2), f(52), total - 30, total], [0, 0.055, 0.055, 0.02, 0.02, 0.045, 0.045, 0], clamp)}
			/>

			{AMBIENCE2.map((a) => {
				const dur = f(a.to) - f(a.from);
				return (
					<Sequence key={a.src} from={f(a.from)} durationInFrames={dur}>
						{a.src === 'birds' ? (
							<Loop durationInFrames={f(8.3)}>
								<Html5Audio src={staticFile(`sfx/${a.src}.mp3`)} volume={a.vol} />
							</Loop>
						) : (
							<Html5Audio
								src={staticFile(`sfx/${a.src}.mp3`)}
								volume={(fr) => interpolate(fr, [0, 15, dur - 20, dur], [0, a.vol, a.vol, 0], clamp)}
							/>
						)}
					</Sequence>
				);
			})}

			{SFX2.map((s, i) => {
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
