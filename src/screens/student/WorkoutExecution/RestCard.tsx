import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Vibration, AppState } from 'react-native';
import { Button, Muted, ProgressBar } from '../../../components/ui';
import { styles } from './WorkoutExecutionScreen.styles';

export interface RestInfo {
  /** Duração inicial, em segundos (vem do exercício) */
  seconds: number;
  /** "Vibra ao acabar e libera a série 2." */
  hint: string;
}

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/**
 * Cronômetro de descanso dentro da tela do exercício, no lugar do botão "Concluir".
 * Conta pela hora de término: se a tela bloquear ou o app for para segundo plano,
 * o tempo continua certo e, ao voltar, o descanso já termina se tiver passado.
 */
export const RestCard = ({ info, onFinish }: { info: RestInfo; onFinish: () => void }) => {
  const [endAt, setEndAt] = useState(() => Date.now() + info.seconds * 1000);
  const [total, setTotal] = useState(info.seconds);
  const [now, setNow] = useState(Date.now());
  const finished = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') setNow(Date.now());
    });
    return () => {
      clearInterval(id);
      sub.remove();
    };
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
    setEndAt((e) => Math.max(Date.now() + 1000, e + delta * 1000));
    setTotal((t) => Math.max(1, t + delta));
  };

  return (
    <View style={styles.restCard} accessible={false}>
      <View style={styles.row}>
        <Muted>Descansando</Muted>
        <Text
          style={styles.restTime}
          accessibilityRole="timer"
          accessibilityLabel={`Descanso, faltam ${remaining} segundos`}
        >
          {fmt(remaining)}
        </Text>
      </View>
      <ProgressBar pct={(remaining / total) * 100} height={10} />
      <View style={styles.row}>
        <Button title="− 15 s" accessibilityLabel="Menos 15 segundos" style={styles.flex} onPress={() => adjust(-15)} />
        <Button title="+ 15 s" accessibilityLabel="Mais 15 segundos" style={styles.flex} onPress={() => adjust(15)} />
        <Button title="Pular" accessibilityLabel="Pular descanso" variant="primary" style={styles.flex} onPress={onFinish} />
      </View>
      <Muted style={styles.center}>{info.hint}</Muted>
    </View>
  );
};

export default RestCard;
