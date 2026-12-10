import {loadFont as loadBangers} from '@remotion/google-fonts/Bangers';
import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';

export const TITLE_FONT = loadBangers('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const BODY_FONT = loadMontserrat('normal', {weights: ['800', '900'], subsets: ['latin']}).fontFamily;
