import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { styles } from './WorkoutsScreen.styles';
import { Workout, WorkoutsStackParamList } from '../../../types';
import type { RootStackParamList } from '../../../types/navigation';
import { mockWorkouts } from '../../../mocks';

type WorkoutsNavigationProp = CompositeNavigationProp<
  StackNavigationProp<WorkoutsStackParamList>,
  StackNavigationProp<RootStackParamList>
>;

const WorkoutsScreen = () => {
  const navigation = useNavigation<WorkoutsNavigationProp>();
  const workouts = mockWorkouts;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '#34C759';
      case 'intermediate':
        return '#FF9500';
      case 'advanced':
        return '#FF3B30';
      default:
        return '#007AFF';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'Iniciante';
      case 'intermediate':
        return 'Intermediário';
      case 'advanced':
        return 'Avançado';
      default:
        return 'Intermediário';
    }
  };

  const renderWorkoutItem = ({ item }: { item: Workout }) => (
    <TouchableOpacity style={styles.workoutCard}>
      <View style={styles.workoutHeader}>
        <Text style={styles.workoutName}>{item.name}</Text>
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
          <Text style={styles.difficultyText}>{getDifficultyText(item.difficulty)}</Text>
        </View>
      </View>
      <Text style={styles.workoutDescription}>{item.description}</Text>
      <View style={styles.workoutStats}>
        <View style={styles.stat}>
          <Ionicons name="time" size={16} color="#666" />
          <Text style={styles.statText}>{item.duration} min</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="fitness" size={16} color="#666" />
          <Text style={styles.statText}>{item.exercises.length} exercícios</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="body" size={16} color="#666" />
          <Text style={styles.statText}>{item.muscleGroups.length} grupos</Text>
        </View>
      </View>
      <View style={styles.workoutActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('WorkoutExecution')}
        >
          <Ionicons name="play" size={16} color="#007AFF" />
          <Text style={styles.actionText}>Iniciar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('WorkoutDetail', { workoutId: item.id })}
        >
          <Ionicons name="eye" size={16} color="#666" />
          <Text style={styles.actionText}>Ver Detalhes</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meus Treinos</Text>
        <Ionicons name="fitness" size={32} color="white" style={styles.headerIcon} />
      </View>

      <FlatList
        data={workouts}
        renderItem={renderWorkoutItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default WorkoutsScreen;
