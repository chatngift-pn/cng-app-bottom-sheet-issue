// src/constants/textStyles.ts

import {TextStyle} from 'react-native';
import {Fonts} from './fonts';

export const TextStyles: {[key: string]: TextStyle} = {
  heading1: {
    fontFamily: Fonts.montserratBold,
    fontSize: 24,
    lineHeight: 32,
  },
  heading2: {
    fontFamily: Fonts.montserratSemiBold,
    fontSize: 20,
    lineHeight: 28,
  },
  heading3: {
    fontFamily: Fonts.montserratRegular,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '700',
  },
  bodyLarge: {
    fontFamily: Fonts.montserratRegular,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
  bodySmall: {
    fontFamily: Fonts.montserratRegular,
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
  caption: {
    fontFamily: Fonts.montserratLight,
    fontSize: 12,
    lineHeight: 16,
  },
  smallText: {
    fontFamily: Fonts.montserratRegular,
    fontWeight: '400',
    fontSize: 12,
  },
};
