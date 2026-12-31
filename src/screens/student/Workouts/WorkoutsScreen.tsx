import React from 'react';
import { View } from 'react-native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Muted } from '../../../components/ui';
import { studentWorkouts } from '../../../mocks';
import { styles } from './WorkoutsScreen.styles';

const WorkoutsScreen = () => {
  const navigation = useRootNavigation();

  return (
    <Screen edges={['top']}>
      <Title accessibilityRole="header">Meus treinos</Title>
      {studentWorkouts.map((w) => (
        <Card key={w.id}>
          <View style={styles.row}>
            <Heading style={styles.flex}>
              {w.letter}: {w.name}
            </Heading>
            <Muted>{w.level}</Muted>
          </View>
          <Muted>{w.description}</Muted>
          <Muted>
            {w.durationMin} min, {w.blocksLabel}
          </Muted>
          <View style={styles.row}>
            <Button
              title="Iniciar"
              variant="primary"
              style={styles.flex}
              accessibilityLabel={`Iniciar treino ${w.letter}`}
              onPress={() => navigation.navigate('WorkoutExecution', { workoutId: w.id })}
            />
            <Button
              title="Ver detalhes"
              style={styles.flex}
              accessibilityLabel={`Ver detalhes do treino ${w.letter}`}
              onPress={() => navigation.navigate('WorkoutDetail', { workoutId: w.id })}
            />
          </View>
        </Card>
      ))}
    </Screen>
  );
};

export default WorkoutsScreen;
