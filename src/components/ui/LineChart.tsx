import React, { useState } from 'react';
import { View, LayoutChangeEvent } from 'react-native';
import Svg, { Path, Circle, Text as SvgText } from 'react-native-svg';
import { colors } from '../../theme';

interface LineChartProps {
  values: number[];
  /** Rótulos do eixo X (um por valor) */
  labels?: string[];
  /** Mostra o valor acima de cada ponto */
  showValues?: boolean;
  height?: number;
  accessibilityLabel: string;
}

/** Gráfico de linha simples em SVG, no estilo do desenho. */
export const LineChart = ({ values, labels, showValues, height = 150, accessibilityLabel }: LineChartProps) => {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  const padX = 20;
  const top = showValues ? 22 : 10;
  const bottom = labels ? 26 : 10;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = values.length > 1 ? (width - padX * 2) / (values.length - 1) : 0;
  const pts = values.map((v, i) => ({
    x: padX + i * step,
    y: top + (1 - (v - min) / span) * (height - top - bottom),
  }));
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  return (
    <View onLayout={onLayout} accessible accessibilityRole="image" accessibilityLabel={accessibilityLabel}>
      {width > 0 && values.length > 0 ? (
        <Svg width={width} height={height}>
          <Path d={d} fill="none" stroke={colors.primary} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          {pts.map((p, i) => (
            <Circle key={`c${i}`} cx={p.x} cy={p.y} r={4} fill={colors.primary} />
          ))}
          {showValues &&
            pts.map((p, i) => (
              <SvgText key={`v${i}`} x={p.x} y={p.y - 10} fill={colors.text} fontSize={13} textAnchor="middle">
                {String(values[i]).replace('.', ',')}
              </SvgText>
            ))}
          {labels?.map((l, i) =>
            pts[i] ? (
              <SvgText key={`l${i}`} x={pts[i].x} y={height - 6} fill={colors.muted} fontSize={12} textAnchor="middle">
                {l}
              </SvgText>
            ) : null,
          )}
        </Svg>
      ) : (
        <View style={{ height }} />
      )}
    </View>
  );
};

export default LineChart;
