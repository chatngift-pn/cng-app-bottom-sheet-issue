/**
 * This file centralizes font family names to avoid magic strings
 * and ensure consistency across the app.
 *
 * The names used here (e.g., 'Montserrat-SemiBold') must exactly match
 * the PostScript name of the font files you have in your assets.
 */

import globals from './globals';

// --- Font Families ---
export const fontFamilies = {
  montserrat: {
    light: 'Montserrat-Light', // 300
    regular: 'Montserrat-Regular', // 400
    medium: 'Montserrat-Medium', // 500
    semiBold: 'Montserrat-SemiBold', // 600
    bold: 'Montserrat-Bold', // 700
  },
  // Add other font families here as needed
};

// --- Font Styles ---
export const fontStyles = {
  montserratLight: {
    fontFamily: fontFamilies.montserrat.light,
  },
  montserratRegular: {
    fontFamily: fontFamilies.montserrat.regular,
  },
  montserratMedium: {
    fontFamily: fontFamilies.montserrat.medium,
  },
  montserratSemiBold: {
    fontFamily: fontFamilies.montserrat.semiBold,
  },
  montserratBold: {
    fontFamily: fontFamilies.montserrat.bold,
  },
};

// --- Font Sizes ---
// Single source of truth for font sizes.
const SIZES = {
  small: 12,
  medium: 14,
  large: 16,
  xlarge: 18,
  xxlarge: 24,
};

const weight: any = {
  light: 300,
  regular: 400,
  medium: 500,
  semiBold: 600,
  bold: 700,
};

const size: Record<string, number> = {
  '10': 10,
  '12': globals.width * 0.031, //12
  '14': globals.width * 0.037, //14
  '16': 16,
  '18': 18,
  '20': 20,
  '22': 22,
  '24': globals.width * 0.061, //24
  '26': globals.width * 0.066, //26
};

// --- Exports for backward compatibility ---

// New, flatter structure for font sizes.
export const fontSizes = SIZES;

// Old, nested structure for font sizes.
export const fonts = {
  // deprecated
  size,
  style: fontFamilies.montserrat,

  // new
  sizeName: SIZES,
  family: fontFamilies.montserrat,
  weight,
};
