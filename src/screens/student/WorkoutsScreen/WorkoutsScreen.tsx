import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { styles } from './WorkoutsScreen.styles';
import { Workout } from '../../../types';

type WorkoutsStackParamList = {
  Workouts: undefined;
  WorkoutExecution: undefined;
};

const WorkoutsScreen = () => {
  const [showModal, setShowModal] = useState(false);
  const navigation = useNavigation<StackNavigationProp<WorkoutsStackParamList>>();

  const workouts: Workout[] = [
    {
      id: '1',
      name: 'Treino A - Peito e Tríceps',
      description: 'Foco em desenvolvimento de força e hipertrofia do peitoral e tríceps',
      difficulty: 'intermediate',
      duration: 45,
      exercises: [
        { 
          exercise: {
            id: '1',
            name: 'Supino Reto',
            description: 'Exercício para peito',
            muscleGroup: 'chest',
            equipment: ['barbell'],
            difficulty: 'intermediate',
            instructions: ['Mantenha os pés firmes no chão']
          },
          sets: 4,
          reps: 12,
          weight: 60,
          restTime: 90
        },
        { 
          exercise: {
            id: '2',
            name: 'Supino Inclinado',
            description: 'Exercício para peito superior',
            muscleGroup: 'chest',
            equipment: ['barbell'],
            difficulty: 'intermediate',
            instructions: ['Ajuste o banco em 30-45 graus']
          },
          sets: 3,
          reps: 12,
          weight: 45,
          restTime: 90
        },
        { 
          exercise: {
            id: '3',
            name: 'Flexão de Braço',
            description: 'Exercício com peso corporal',
            muscleGroup: 'chest',
            equipment: ['bodyweight'],
            difficulty: 'beginner',
            instructions: ['Mantenha o corpo em linha reta']
          },
          sets: 3,
          reps: 20,
          weight: undefined,
          restTime: 60
        },
        { 
          exercise: {
            id: '4',
            name: 'Extensão de Tríceps',
            description: 'Exercício para tríceps',
            muscleGroup: 'triceps',
            equipment: ['cable'],
            difficulty: 'intermediate',
            instructions: ['Mantenha os cotovelos fixos']
          },
          sets: 3,
          reps: 15,
          weight: 20,
          restTime: 60
        },
      ],
      muscleGroups: ['chest', 'triceps'],
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Treino B - Costas e Bíceps',
      description: 'Desenvolvimento da força e volume da parte superior das costas',
      difficulty: 'intermediate',
      duration: 50,
      exercises: [
        { 
          exercise: {
            id: '5',
            name: 'Puxada na Frente',
            description: 'Exercício para costas',
            muscleGroup: 'back',
            equipment: ['cable'],
            difficulty: 'intermediate',
            instructions: ['Puxe a barra em direção ao peito']
          },
          sets: 4,
          reps: 12,
          weight: 50,
          restTime: 90
        },
        { 
          exercise: {
            id: '6',
            name: 'Remada Curvada',
            description: 'Exercício para costas',
            muscleGroup: 'back',
            equipment: ['barbell'],
            difficulty: 'intermediate',
            instructions: ['Mantenha as costas retas']
          },
          sets: 3,
          reps: 12,
          weight: 40,
          restTime: 90
        },
        { 
          exercise: {
            id: '7',
            name: 'Rosca Direta',
            description: 'Exercício para bíceps',
            muscleGroup: 'biceps',
            equipment: ['barbell'],
            difficulty: 'beginner',
            instructions: ['Mantenha os cotovelos fixos']
          },
          sets: 3,
          reps: 15,
          weight: 25,
          restTime: 60
        },
        { 
          exercise: {
            id: '8',
            name: 'Rosca Martelo',
            description: 'Exercício para bíceps',
            muscleGroup: 'biceps',
            equipment: ['dumbbell'],
            difficulty: 'beginner',
            instructions: ['Mantenha os pulsos neutros']
          },
          sets: 3,
          reps: 15,
          weight: 15,
          restTime: 60
        },
      ],
      muscleGroups: ['back', 'biceps'],
      createdAt: new Date(),
    },
    {
      id: '3',
      name: 'Treino C - Pernas',
      description: 'Treino completo para desenvolvimento das pernas',
      difficulty: 'advanced',
      duration: 60,
      exercises: [
        { 
          exercise: {
            id: '9',
            name: 'Agachamento',
            description: 'Exercício para pernas',
            muscleGroup: 'legs',
            equipment: ['barbell'],
            difficulty: 'advanced',
            instructions: ['Mantenha o peito erguido']
          },
          sets: 4,
          reps: 12,
          weight: 80,
          restTime: 120
        },
        { 
          exercise: {
            id: '10',
            name: 'Leg Press',
            description: 'Exercício para pernas',
            muscleGroup: 'legs',
            equipment: ['machine'],
            difficulty: 'intermediate',
            instructions: ['Ajuste a posição dos pés']
          },
          sets: 3,
          reps: 12,
          weight: 100,
          restTime: 90
        },
        { 
          exercise: {
            id: '11',
            name: 'Extensão de Pernas',
            description: 'Exercício para quadríceps',
            muscleGroup: 'legs',
            equipment: ['machine'],
            difficulty: 'beginner',
            instructions: ['Foque no movimento controlado']
          },
          sets: 3,
          reps: 15,
          weight: 60,
          restTime: 60
        },
        { 
          exercise: {
            id: '12',
            name: 'Flexão de Pernas',
            description: 'Exercício para posterior',
            muscleGroup: 'legs',
            equipment: ['machine'],
            difficulty: 'beginner',
            instructions: ['Mantenha o quadril estável']
          },
          sets: 3,
          reps: 15,
          weight: 50,
          restTime: 60
        },
      ],
      muscleGroups: ['legs'],
      createdAt: new Date(),
    },
  ];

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
        {item.id === '1' ? (
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => navigation.navigate('WorkoutExecution')}
          >
            <Ionicons name="play" size={16} color="#007AFF" />
            <Text style={styles.actionText}>Iniciar</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="play" size={16} color="#007AFF" />
            <Text style={styles.actionText}>Iniciar</Text>
          </TouchableOpacity>
        )}
        {item.id === '1' ? (
          <TouchableOpacity style={styles.actionButton} onPress={() => setShowModal(true)}>
            <Ionicons name="eye" size={16} color="#666" />
            <Text style={styles.actionText}>Ver Detalhes</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="eye" size={16} color="#666" />
            <Text style={styles.actionText}>Ver Detalhes</Text>
          </TouchableOpacity>
        )}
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

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { padding: 0, height: '90%' }]}>
            <ScrollView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
              {/* Header Azul */}
              <View style={styles.workoutDetailHeader}>
                <TouchableOpacity 
                  style={styles.workoutDetailCloseButton} 
                  onPress={() => setShowModal(false)}
                >
                  <Ionicons name="close" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.workoutDetailName}>Treino A - Peito e Tríceps</Text>
                <Text style={styles.workoutDetailDescription}>
                  Foco em desenvolvimento de força e hipertrofia do peitoral e tríceps
                </Text>
                <View style={styles.workoutDetailStats}>
                  <View style={styles.workoutDetailStat}>
                    <Ionicons name="time" size={16} color="#666" />
                    <Text style={styles.workoutDetailStatText}>45 min</Text>
                  </View>
                  <View style={styles.workoutDetailStat}>
                    <Ionicons name="fitness" size={16} color="#666" />
                    <Text style={styles.workoutDetailStatText}>4 exercícios</Text>
                  </View>
                  <View style={styles.workoutDetailStat}>
                    <Ionicons name="body" size={16} color="#666" />
                    <Text style={styles.workoutDetailStatText}>Intermediário</Text>
                  </View>
                </View>
              </View>

              {/* Start Button */}
              <View style={styles.workoutDetailStartSection}>
                <TouchableOpacity 
                  style={styles.workoutDetailStartButton}
                  onPress={() => {
                    setShowModal(false);
                    navigation.navigate('WorkoutExecution');
                  }}
                >
                  <Ionicons name="play" size={24} color="white" />
                  <Text style={styles.workoutDetailStartButtonText}>Iniciar Treino</Text>
                </TouchableOpacity>
              </View>

              {/* Exercises */}
              <View style={styles.workoutDetailSection}>
                <Text style={styles.workoutDetailSectionTitle}>Exercícios</Text>
                {[
                  {
                    id: '1',
                    name: 'Supino Reto',
                    sets: 4,
                    reps: '8-12',
                    weight: '60kg',
                    rest: '90s',
                  },
                  {
                    id: '2',
                    name: 'Supino Inclinado',
                    sets: 3,
                    reps: '10-12',
                    weight: '45kg',
                    rest: '90s',
                  },
                  {
                    id: '3',
                    name: 'Flexão de Braço',
                    sets: 3,
                    reps: '15-20',
                    weight: 'Peso corporal',
                    rest: '60s',
                  },
                  {
                    id: '4',
                    name: 'Extensão de Tríceps',
                    sets: 3,
                    reps: '12-15',
                    weight: '20kg',
                    rest: '60s',
                  },
                ].map((exercise, index) => (
                  <View key={exercise.id} style={styles.workoutDetailExerciseCard}>
                    <View style={styles.workoutDetailExerciseHeader}>
                      <View style={styles.workoutDetailExerciseNumber}>
                        <Text style={styles.workoutDetailExerciseNumberText}>{index + 1}</Text>
                      </View>
                      <View style={styles.workoutDetailExerciseInfo}>
                        <Text style={styles.workoutDetailExerciseName}>{exercise.name}</Text>
                        <Text style={styles.workoutDetailExerciseDetails}>
                          {exercise.sets} séries • {exercise.reps} repetições
                        </Text>
                      </View>
                      <TouchableOpacity style={styles.workoutDetailExerciseButton}>
                        <Ionicons name="play-circle" size={24} color="#007AFF" />
                      </TouchableOpacity>
                    </View>
                    <View style={styles.workoutDetailExerciseStats}>
                      <View style={styles.workoutDetailExerciseStat}>
                        <Text style={styles.workoutDetailExerciseStatLabel}>Peso</Text>
                        <Text style={styles.workoutDetailExerciseStatValue}>{exercise.weight}</Text>
                      </View>
                      <View style={styles.workoutDetailExerciseStat}>
                        <Text style={styles.workoutDetailExerciseStatLabel}>Descanso</Text>
                        <Text style={styles.workoutDetailExerciseStatValue}>{exercise.rest}</Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>

              {/* Tips */}
              <View style={styles.workoutDetailSection}>
                <Text style={styles.workoutDetailSectionTitle}>Dicas para este treino</Text>
                <View style={styles.workoutDetailTipsContainer}>
                  <View style={styles.workoutDetailTipItem}>
                    <Ionicons name="bulb" size={16} color="#FF9500" />
                    <Text style={styles.workoutDetailTipText}>
                      Mantenha o peito contraído durante todo o movimento
                    </Text>
                  </View>
                  <View style={styles.workoutDetailTipItem}>
                    <Ionicons name="bulb" size={16} color="#FF9500" />
                    <Text style={styles.workoutDetailTipText}>
                      Respire profundamente entre as séries
                    </Text>
                  </View>
                  <View style={styles.workoutDetailTipItem}>
                    <Ionicons name="bulb" size={16} color="#FF9500" />
                    <Text style={styles.workoutDetailTipText}>
                      Foque na qualidade do movimento, não apenas no peso
                    </Text>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default WorkoutsScreen; 