import { memo } from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { ICONS, type IconEl, type IconName } from './paths';

export { ICONS, ICON_NAMES, type IconName } from './paths';

function El({ e, color }: { e: IconEl; color: string }) {
  const fill = e.fill ? color : 'none';
  const stroke = e.noStroke ? 'none' : undefined;
  if (e.t === 'path') return <Path d={e.d} fill={fill} stroke={stroke} strokeDasharray={e.dash} />;
  if (e.t === 'circle') return <Circle cx={e.cx} cy={e.cy} r={e.r} fill={fill} stroke={stroke} />;
  return <Rect x={e.x} y={e.y} width={e.width} height={e.height} rx={e.rx} fill={fill} stroke={stroke} />;
}

/**
 * Henna Trace's own icon set (design system › Icons; paths generated from the mockup's bundle.js): 24 px grid, 1.8
 * stroke, round caps. Sizes: 24 default, 20–22 in round buttons and rows, 16–18 in chips. Decorative — hidden from
 * screen readers; the pressable around it carries the label.
 */
export const Icon = memo(function Icon({
  name,
  size = 24,
  color,
  strokeWidth = 1.8,
}: {
  name: IconName;
  size?: number;
  color: string;
  strokeWidth?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" focusable={false}>
      <G fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name].map((e, i) => (
          <El key={i} e={e} color={color} />
        ))}
      </G>
    </Svg>
  );
});
