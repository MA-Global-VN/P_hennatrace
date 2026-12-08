import { Text, type TextProps, type TextStyle } from 'react-native';

import { MAX_FONT_SCALE, useTheme, type ColorKey, type TypeKey } from '@/theme';

export interface TxtProps extends TextProps {
  /** Type style of the design system (default body). */
  variant?: TypeKey;
  /** Theme colour token (default ink). For Trace / Lightbox text pass `style={{ color: fixed.traceInk }}`. */
  color?: ColorKey;
  align?: TextStyle['textAlign'];
}

/**
 * Text in the design's type scale (Fraunces for display / title-lg / title, Figtree for the rest). Grows with the
 * phone's text size up to 200 % (product.md §5.0) — never past it.
 */
export function Txt({ variant = 'body', color = 'ink', align, style, maxFontSizeMultiplier = MAX_FONT_SCALE, ...rest }: TxtProps) {
  const t = useTheme();
  return (
    <Text
      {...rest}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={[t.type[variant], { color: t.colors[color] }, align ? { textAlign: align } : null, style]}
    />
  );
}
