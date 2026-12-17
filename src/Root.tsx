import React from 'react';
import {Composition} from 'remotion';
import {Episode2} from './ep2/Episode2';
import {DURATION_S, FPS, H, W} from './lib';
import {TikTok} from './TikTok';

export const Root: React.FC = () => (
	<>
		<Composition id="TikTok" component={TikTok} durationInFrames={DURATION_S * FPS} fps={FPS} width={W} height={H} />
		<Composition id="Episode2" component={Episode2} durationInFrames={DURATION_S * FPS} fps={FPS} width={W} height={H} />
	</>
);
