import React from 'react';
import { Text } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Heading, Muted, StatRow } from '../../../components/ui';
import { findWorkout, homeSummary, sessionsInPeriod, loadStats, br } from '../../../mocks';
import { styles } from './TreinoConcluidoScreen.styles';

/** Maior ganho de carga (histórico de exemplo) entre os exercícios do treino. */
const bestGain = (workoutId: string) => {
  let best: { name: string; gain: number } | null = null;
  for (const e of findWorkout(workoutId).exercises) {
    const st = loadStats(sessionsInPeriod(e.id, '4w'));
    if (st && st.gain > 0 && (!best || st.gain > best.gain)) best = { name: e.name, gain: st.gain };
  }
  return best;
};

const TreinoConcluidoScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'WorkoutDone'>>();
  const { workoutId, minutes, sets } = route.params;
  const workout = findWorkout(workoutId);
  const gain = bestGain(workoutId);
  const summary = `${workout.name}, ${minutes} min`;

  return (
    <Screen
      contentStyle={styles.content}
      footer={
        <>
          <Button
            title="Compartilhar"
            variant="primary"
            onPress={() => navigation.replace('NewPost', { attachWorkout: summary })}
          />
          <Button title="Agora não" onPress={() => navigation.navigate('AlunoTabs', { screen: 'Home' })} />
        </>
      }
    >
      <Text style={styles.title} accessibilityRole="header">
        Treino concluído
      </Text>
      <Muted style={styles.center}>
        {workout.name}, {minutes} {minutes === 1 ? 'minuto' : 'minutos'}
      </Muted>
      <Card>
        <StatRow
          items={[
            { value: String(sets), label: sets === 1 ? 'série' : 'séries' },
            gain
              ? { value: `+${br(gain.gain)} kg`, label: `no ${gain.name.toLowerCase()}` }
              : { value: `${minutes} min`, label: 'de treino' },
            { value: String(homeSummary.streakDays + 1), label: 'dias seguidos' },
          ]}
        />
      </Card>
      <Card>
        <Heading>Compartilhar com a turma?</Heading>
        <Muted>Só o nome do treino e a duração.</Muted>
      </Card>
    </Screen>
  );
};

export default TreinoConcluidoScreen;
