import React from 'react';
import {Composition} from 'remotion';
import {DURATION_S, FPS, H, W} from './lib';
import {TikTok} from './TikTok';

export const Root: React.FC = () => (
	<Composition id="TikTok" component={TikTok} durationInFrames={DURATION_S * FPS} fps={FPS} width={W} height={H} />
);
