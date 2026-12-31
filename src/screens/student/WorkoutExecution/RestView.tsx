import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Vibration } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Screen, Card, Button, Heading, Muted } from '../../../components/ui';
import { colors } from '../../../theme';
import { styles } from './WorkoutExecutionScreen.styles';

export interface RestInfo {
  /** Duração inicial, em segundos (vem do exercício) */
  seconds: number;
  /** "Supino reto, série 1 concluída" */
  doneLabel: string;
  /** "A seguir: série 2" */
  nextTitle: string;
  /** "8 a 12 reps com 60 kg" */
  nextText: string;
}

const SIZE = 240;
const STROKE = 14;
const R = (SIZE - STROKE) / 2;
const CIRC = 2 * Math.PI * R;

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** Contagem do descanso. Usa a hora de término, então não atrasa se o app travar um pouco. */
export const RestView = ({ info, onFinish }: { info: RestInfo; onFinish: () => void }) => {
  const [endAt, setEndAt] = useState(() => Date.now() + info.seconds * 1000);
  const [total, setTotal] = useState(info.seconds);
  const [now, setNow] = useState(Date.now());
  const finished = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, Math.ceil((endAt - now) / 1000));

  useEffect(() => {
    if (remaining === 0 && !finished.current) {
      finished.current = true;
      Vibration.vibrate([0, 500, 200, 500]);
      onFinish();
    }
  }, [remaining, onFinish]);

  const adjust = (delta: number) => {
    const next = Math.max(Date.now() + 1000, endAt + delta * 1000);
    setEndAt(next);
    setTotal((t) => Math.max(1, t + delta));
  };

  const pct = total > 0 ? remaining / total : 0;

  return (
    <Screen
      scroll={false}
      footer={<Button title="Pular descanso" variant="primary" onPress={onFinish} />}
    >
      <Muted>{info.doneLabel}</Muted>
      <View style={styles.ringWrap} accessible accessibilityRole="timer" accessibilityLabel={`Descanso, faltam ${remaining} segundos`}>
        <Svg width={SIZE} height={SIZE} style={styles.ringSvg}>
          <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke={colors.cardHigh} strokeWidth={STROKE} fill="none" />
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            stroke={colors.primary}
            strokeWidth={STROKE}
            fill="none"
            strokeDasharray={`${CIRC} ${CIRC}`}
            strokeDashoffset={CIRC * (1 - pct)}
            strokeLinecap="round"
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </Svg>
        <Muted>Descanso</Muted>
        <Text style={styles.ringTime}>{fmt(remaining)}</Text>
      </View>
      <View style={styles.row}>
        <Button title="Menos 15 s" style={styles.flex} onPress={() => adjust(-15)} />
        <Button title="Mais 15 s" style={styles.flex} onPress={() => adjust(15)} />
      </View>
      <Card>
        <Heading>{info.nextTitle}</Heading>
        <Muted>{info.nextText}</Muted>
      </Card>
      <Muted style={styles.center}>O celular vibra quando o tempo acabar.</Muted>
    </Screen>
  );
};

export default RestView;
