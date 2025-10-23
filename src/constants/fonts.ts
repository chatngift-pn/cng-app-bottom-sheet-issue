export const Fonts = {
  montserratRegular: 'Montserrat-Regular',
  montserratMedium: 'Montserrat-Medium',
  montserratSemiBold: 'Montserrat-SemiBold',
  montserratBold: 'Montserrat-Bold',
  montserratLight: 'Montserrat-Light',
};

export type FontKeys = keyof typeof Fonts;
export const FontSizes = {
  small: 12,
  medium: 14,
  large: 16,
  xlarge: 18,
};
export type FontSizeKeys = keyof typeof FontSizes;
export const FontWeights = {
  thin: '100',
  extraLight: '200',
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  extraBold: '800',
  black: '900',
};
export type FontWeightKeys = keyof typeof FontWeights;
export const FontStyles = {
  normal: 'normal',
  italic: 'italic',
  oblique: 'oblique',
};
export type FontStyleKeys = keyof typeof FontStyles;
export const FontLineHeights = {
  small: 16,
  medium: 20,
  large: 24,
  xlarge: 28,
};
export type FontLineHeightKeys = keyof typeof FontLineHeights;
export const FontLetterSpacings = {
  small: 0,
  medium: 0.5,
  large: 1,
  xlarge: 1.5,
};
export type FontLetterSpacingKeys = keyof typeof FontLetterSpacings;
export const FontTextTransforms = {
  none: 'none',
  capitalize: 'capitalize',
  uppercase: 'uppercase',
  lowercase: 'lowercase',
};
export type FontTextTransformKeys = keyof typeof FontTextTransforms;
export const FontTextDecorations = {
  none: 'none',
  underline: 'underline',
  lineThrough: 'line-through',
  overline: 'overline',
};
export type FontTextDecorationKeys = keyof typeof FontTextDecorations;
export const FontTextAligns = {
  auto: 'auto',
  left: 'left',
  right: 'right',
  center: 'center',
  justify: 'justify',
};
export type FontTextAlignKeys = keyof typeof FontTextAligns;
export const FontTextJustifies = {
  auto: 'auto',
  start: 'start',
  end: 'end',
  center: 'center',
  left: 'left',
  right: 'right',
  matchParent: 'match-parent',
  interWord: 'inter-word',
};
