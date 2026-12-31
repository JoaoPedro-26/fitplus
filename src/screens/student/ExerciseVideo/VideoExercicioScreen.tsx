import React, { useEffect, useState } from 'react';
import { View, Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Muted, ProgressBar } from '../../../components/ui';
import { colors } from '../../../theme';
import { styles } from './VideoExercicioScreen.styles';

/** Duração do vídeo de exemplo, em segundos. */
const DURATION = 34;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * Tela de vídeo. Ainda não há vídeo real: o player é só visual (a barra anda,
 * pausar/câmera lenta/repetir mudam o tempo), para não exigir uma biblioteca
 * nativa nova antes de existirem os vídeos do professor.
 */
const VideoExercicioScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'ExerciseVideo'>>();
  const { title, tip } = route.params;
  const [playing, setPlaying] = useState(true);
  const [slow, setSlow] = useState(false);
  const [pos, setPos] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const step = slow ? 0.125 : 0.25;
    const id = setInterval(() => {
      setPos((p) => {
        if (p + step >= DURATION) {
          setPlaying(false);
          return DURATION;
        }
        return p + step;
      });
    }, 250);
    return () => clearInterval(id);
  }, [playing, slow]);

  const replay = () => {
    setPos(0);
    setPlaying(true);
  };

  return (
    <Screen footer={<Button title="Voltar para a série" onPress={() => navigation.goBack()} />}>
      <View style={styles.row}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10} accessibilityRole="button">
          <Muted>Fechar</Muted>
        </Pressable>
        <Muted>Vídeo do exercício</Muted>
      </View>
      <Title accessibilityRole="header">{title}</Title>

      <View style={styles.video}>
        <Svg width={180} height={120} viewBox="0 0 180 120" fill="none" stroke={colors.muted} strokeWidth={6} strokeLinecap="round">
          <Path d="M20 90h140M45 90v22M135 90v22M50 78h60l25-14M75 78l-8-38M95 78l8-38M45 40h80M45 26v28M125 26v28" />
        </Svg>
        <Muted>Aqui toca o vídeo do professor</Muted>
      </View>

      <ProgressBar pct={(pos / DURATION) * 100} />
      <View style={styles.row}>
        <Muted>{fmt(pos)}</Muted>
        <Muted>{fmt(DURATION)}</Muted>
      </View>

      <View style={styles.row}>
        <Button
          title={slow ? 'Velocidade normal' : 'Câmera lenta'}
          style={styles.flex}
          onPress={() => setSlow((v) => !v)}
        />
        <Button
          title={playing ? 'Pausar' : 'Tocar'}
          variant="primary"
          style={styles.flex}
          onPress={() => (pos >= DURATION ? replay() : setPlaying((v) => !v))}
        />
        <Button title="Repetir" style={styles.flex} onPress={replay} />
      </View>

      {tip ? (
        <Card>
          <Heading>Atenção</Heading>
          <Muted>{tip}</Muted>
        </Card>
      ) : null}
    </Screen>
  );
};

export default VideoExercicioScreen;
