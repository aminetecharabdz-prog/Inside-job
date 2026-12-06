import React from 'react';
import {Composition} from 'remotion';
// Point this at the current episode file (copy it into src/ first).
import {Nose as Episode, DUR} from './Episode';
export const Root: React.FC = () => <Composition id="Episode" component={Episode} durationInFrames={DUR} fps={30} width={1080} height={1920} />;
