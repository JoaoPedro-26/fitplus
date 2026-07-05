import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { mockWorkouts } from '../../../mocks';
import type { RootStackParamList } from '../../../types/navigation';
import { styles } from './WorkoutDetailScreen.styles';

const WorkoutDetailScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'WorkoutDetail'>>();
  const workout = mockWorkouts.find((w) => w.id === route.params.workoutId) ?? mockWorkouts[0];

  const exercises = workout.exercises.map((item) => ({
    id: item.exercise.id,
    name: item.exercise.name,
    sets: item.sets,
    reps: String(item.reps),
    weight: item.weight ? `${item.weight}kg` : 'Peso corporal',
    rest: `${item.restTime}s`,
  }));

  const handleStartWorkout = () => {
    navigation.navigate('AlunoTabs', {
      screen: 'Workouts',
      params: { screen: 'WorkoutExecution' },
    } as never);
  };

  const handleExercisePress = (exerciseId: string, exerciseName: string) => {
    navigation.navigate('ExerciseDetail', { exerciseId, exerciseName });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navHeader}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Detalhes do Treino</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.workoutName}>{workout.name}</Text>
          <Text style={styles.workoutDescription}>{workout.description}</Text>
          <View style={styles.workoutStats}>
            <View style={styles.stat}>
              <Ionicons name="time" size={16} color="#666" />
              <Text style={styles.statText}>{workout.duration} min</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="fitness" size={16} color="#666" />
              <Text style={styles.statText}>{exercises.length} exercícios</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="body" size={16} color="#666" />
              <Text style={styles.statText}>Intermediário</Text>
            </View>
          </View>
        </View>

        <View style={styles.startSection}>
          <TouchableOpacity style={styles.startButton} onPress={handleStartWorkout}>
            <Ionicons name="play" size={24} color="white" />
            <Text style={styles.startButtonText}>Iniciar Treino</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Exercícios</Text>
          {exercises.map((exercise, index) => (
            <View key={exercise.id} style={styles.exerciseCard}>
              <View style={styles.exerciseHeader}>
                <View style={styles.exerciseNumber}>
                  <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <Text style={styles.exerciseDetails}>
                    {exercise.sets} séries • {exercise.reps} repetições
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.exerciseButton}
                  onPress={() => handleExercisePress(exercise.id, exercise.name)}
                >
                  <Ionicons name="play-circle" size={24} color="#007AFF" />
                </TouchableOpacity>
              </View>
              <View style={styles.exerciseStats}>
                <View style={styles.exerciseStat}>
                  <Text style={styles.exerciseStatLabel}>Peso</Text>
                  <Text style={styles.exerciseStatValue}>{exercise.weight}</Text>
                </View>
                <View style={styles.exerciseStat}>
                  <Text style={styles.exerciseStatLabel}>Descanso</Text>
                  <Text style={styles.exerciseStatValue}>{exercise.rest}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dicas para este treino</Text>
          <View style={styles.tipsContainer}>
            <View style={styles.tipItem}>
              <Ionicons name="bulb" size={16} color="#FF9500" />
              <Text style={styles.tipText}>
                Mantenha o peito contraído durante todo o movimento
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="bulb" size={16} color="#FF9500" />
              <Text style={styles.tipText}>
                Respire profundamente entre as séries
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Ionicons name="bulb" size={16} color="#FF9500" />
              <Text style={styles.tipText}>
                Foque na qualidade do movimento, não apenas no peso
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WorkoutDetailScreen;
