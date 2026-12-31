import React from 'react';
import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Muted, Tag, BackLink } from '../../../components/ui';
import { findWorkout, methodInfo } from '../../../mocks';
import { styles } from './WorkoutDetailScreen.styles';

const WorkoutDetailScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'WorkoutDetail'>>();
  const workout = findWorkout(route.params.workoutId);

  return (
    <Screen>
      <BackLink onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">
        {workout.letter}: {workout.name}
      </Title>
      <Muted>
        {workout.durationMin} min, {workout.blocksLabel}, {workout.level.toLowerCase()}
      </Muted>
      <Button
        title="Iniciar treino"
        variant="primary"
        onPress={() => navigation.navigate('WorkoutExecution', { workoutId: workout.id })}
      />

      {workout.exercises.map((e) => (
        <Card
          key={e.id}
          onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: e.id, exerciseName: e.name })}
          accessibilityLabel={`${e.name}, ${methodInfo[e.method].name}, ${e.summary}, ${e.loadLabel}`}
        >
          <View style={styles.row}>
            <Heading style={styles.flex}>{e.name}</Heading>
            <Tag label={methodInfo[e.method].tag} />
          </View>
          <View style={styles.row}>
            <Muted>{e.summary}</Muted>
            <Muted>{e.loadLabel}</Muted>
          </View>
        </Card>
      ))}

      <Button title="O que significa cada método?" onPress={() => navigation.navigate('MethodGuide')} />

      <Card>
        <Heading>Dicas para este treino</Heading>
        <Muted>{workout.tips}</Muted>
      </Card>
    </Screen>
  );
};

export default WorkoutDetailScreen;
