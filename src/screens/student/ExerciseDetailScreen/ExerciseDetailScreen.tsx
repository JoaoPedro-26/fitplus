import React from 'react';
import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Muted, Body, Tag, BackLink, SectionTitle } from '../../../components/ui';
import { findExercise, methodInfo } from '../../../mocks';
import { styles } from './ExerciseDetailScreen.styles';

const ExerciseDetailScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'ExerciseDetail'>>();
  const { exerciseId, exerciseName } = route.params;
  const found = findExercise(exerciseId);

  if (!found) {
    return (
      <Screen>
        <BackLink onPress={() => navigation.goBack()} />
        <Title>{exerciseName || 'Exercício'}</Title>
        <Muted>Ainda não há detalhes para este exercício.</Muted>
      </Screen>
    );
  }

  const { exercise: e } = found;

  return (
    <Screen
      footer={
        <Button title="Histórico de cargas" onPress={() => navigation.navigate('LoadHistory', { exerciseId: e.id })} />
      }
    >
      <BackLink onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">{e.name}</Title>
      <Muted>
        {e.lines.length} séries ({e.summary}), {methodInfo[e.method].name.toLowerCase()}, descanso de {e.restSeconds} s
      </Muted>

      <View style={styles.video}>
        <Button
          title="Ver vídeo"
          variant="primary"
          onPress={() => navigation.navigate('ExerciseVideo', { title: e.name, tip: e.videoTip })}
        />
      </View>

      <SectionTitle>Músculos ativados</SectionTitle>
      <View style={styles.tags}>
        {e.muscles.map((m) => (
          <Tag key={m} label={m} />
        ))}
      </View>

      <SectionTitle>Como executar</SectionTitle>
      {e.howTo.map((h) => (
        <Card key={h}>
          <Body>{h}</Body>
        </Card>
      ))}
    </Screen>
  );
};

export default ExerciseDetailScreen;
