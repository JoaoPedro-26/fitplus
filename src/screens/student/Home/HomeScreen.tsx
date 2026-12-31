import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { AlunoTabParamList, RootStackParamList } from '../../../types/navigation';
import { Screen, Card, Button, Title, Heading, Muted, StatRow, SectionTitle } from '../../../components/ui';
import { studentProfile, homeSummary, formatToday, findWorkout, todayWorkoutId } from '../../../mocks';
import { styles } from './HomeScreen.styles';

type Nav = CompositeNavigationProp<BottomTabNavigationProp<AlunoTabParamList, 'Home'>, StackNavigationProp<RootStackParamList>>;

const StudentHomeScreen = () => {
  const navigation = useNavigation<Nav>();
  const today = findWorkout(todayWorkoutId);

  return (
    <Screen edges={['top']}>
      <View style={styles.header}>
        <View style={styles.flex}>
          <Muted>{formatToday()}</Muted>
          <Title accessibilityRole="header">Olá, {studentProfile.firstName}</Title>
        </View>
        <Button title="Avisos" onPress={() => navigation.navigate('Class')} />
      </View>

      <Card tone="highlight">
        <Text style={styles.onPrimary}>Treino de hoje</Text>
        <Title style={styles.onPrimary}>{today.name}</Title>
        <Text style={styles.onPrimary}>
          {today.blocksLabel}, cerca de {today.durationMin} min
        </Text>
        <Button
          title="Iniciar treino"
          variant="dark"
          onPress={() => navigation.navigate('WorkoutExecution', { workoutId: today.id })}
        />
      </Card>

      <Card>
        <StatRow
          items={[
            { value: String(homeSummary.workoutsThisWeek), label: 'treinos na semana' },
            { value: `${homeSummary.avgMinutes} min`, label: 'em média' },
            { value: String(homeSummary.streakDays), label: 'dias seguidos' },
          ]}
        />
      </Card>

      <Card row onPress={() => navigation.navigate('Diet')} accessibilityLabel="Abrir minha dieta">
        <View style={styles.flex}>
          <Heading>Minha dieta</Heading>
          <Muted>Próxima: {homeSummary.nextMeal}</Muted>
        </View>
        <Button title="Abrir" onPress={() => navigation.navigate('Diet')} />
      </Card>

      <SectionTitle>Treinos recentes</SectionTitle>
      {homeSummary.recent.map((r) => (
        <Card key={r.name} onPress={() => navigation.navigate('WorkoutDetail', { workoutId: r.workoutId })}>
          <Heading>{r.name}</Heading>
          <Muted>{r.when}</Muted>
        </Card>
      ))}

      <Card>
        <Heading>Dica do dia</Heading>
        <Muted>{homeSummary.tip}</Muted>
      </Card>
    </Screen>
  );
};

export default StudentHomeScreen;
