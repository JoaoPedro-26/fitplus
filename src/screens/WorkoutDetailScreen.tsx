import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const WorkoutDetailScreen = () => {
  const exercises = [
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
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.workoutName}>Treino A - Peito e Tríceps</Text>
          <Text style={styles.workoutDescription}>
            Foco em desenvolvimento de força e hipertrofia do peitoral e tríceps
          </Text>
          <View style={styles.workoutStats}>
            <View style={styles.stat}>
              <Ionicons name="time" size={16} color="#666" />
              <Text style={styles.statText}>45 min</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="fitness" size={16} color="#666" />
              <Text style={styles.statText}>4 exercícios</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons name="body" size={16} color="#666" />
              <Text style={styles.statText}>Intermediário</Text>
            </View>
          </View>
        </View>

        {/* Start Button */}
        <View style={styles.startSection}>
          <TouchableOpacity style={styles.startButton}>
            <Ionicons name="play" size={24} color="white" />
            <Text style={styles.startButtonText}>Iniciar Treino</Text>
          </TouchableOpacity>
        </View>

        {/* Exercises */}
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
                <TouchableOpacity style={styles.exerciseButton}>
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

        {/* Tips */}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
  },
  workoutName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  workoutDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
    lineHeight: 22,
  },
  workoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 4,
  },
  startSection: {
    padding: 20,
  },
  startButton: {
    backgroundColor: '#34C759',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  exerciseCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  exerciseNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  exerciseNumberText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#666',
  },
  exerciseButton: {
    padding: 8,
  },
  exerciseStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  exerciseStat: {
    alignItems: 'center',
  },
  exerciseStatLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  exerciseStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  tipsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
});

export default WorkoutDetailScreen; 