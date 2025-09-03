import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Vibration,
  TextInput,
  Modal,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LineChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

const WorkoutExecutionScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [timer, setTimer] = useState(10);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [completedSets, setCompletedSets] = useState<number[]>([]);
  const [weights, setWeights] = useState<{ [key: string]: string }>({});
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Mock data para os exercícios
  const exercises = [
    {
      id: '1',
      name: 'Supino Reto',
      sets: 4,
      reps: '8-12',
      weight: '60kg',
      restTime: 90,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Peitoral Maior', 'Tríceps', 'Deltóide Anterior'],
      tips: [
        'Mantenha os pés firmes no chão',
        'Contraia o abdômen durante todo o movimento',
        'Mantenha os cotovelos próximos ao corpo',
        'Empurre com força explosiva na subida'
      ]
    },
    {
      id: '2',
      name: 'Supino Inclinado',
      sets: 3,
      reps: '10-12',
      weight: '45kg',
      restTime: 90,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Peitoral Maior', 'Deltóide Anterior'],
      tips: [
        'Ajuste o banco em 30-45 graus',
        'Foque no movimento controlado',
        'Mantenha os ombros estáveis',
        'Respire profundamente entre as séries'
      ]
    },
    {
      id: '3',
      name: 'Flexão de Braço',
      sets: 3,
      reps: '15-20',
      weight: 'Peso corporal',
      restTime: 60,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Peitoral Maior', 'Tríceps', 'Core'],
      tips: [
        'Mantenha o corpo alinhado',
        'Desça até quase tocar o chão',
        'Empurre com força na subida',
        'Mantenha o core contraído'
      ]
    },
    {
      id: '4',
      name: 'Extensão de Tríceps',
      sets: 3,
      reps: '12-15',
      weight: '20kg',
      restTime: 60,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Tríceps', 'Deltóide Posterior'],
      tips: [
        'Mantenha os cotovelos fixos',
        'Foque no movimento do tríceps',
        'Desça com controle',
        'Estenda completamente na subida'
      ]
    }
  ];

  const currentExercise = exercises[currentExerciseIndex];

  useEffect(() => {
    if (isTimerRunning && timer > 0) {
      timerRef.current = setTimeout(() => {
        setTimer(timer - 1);
        // Vibra quando faltam 5 segundos ou menos
        if (timer <= 5) {
          Vibration.vibrate(200);
        }
      }, 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
      setShowTimer(false);
      Vibration.vibrate([0, 500, 200, 500]);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [timer, isTimerRunning]);

  const handleStartTimer = () => {
    setIsTimerRunning(true);
  };

  const handleStopTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimer(10);
  };

  const completeSet = () => {
    if (!completedSets.includes(currentSet)) {
      setCompletedSets([...completedSets, currentSet]);
      
      // Mostra o timer e inicia automaticamente
      setShowTimer(true);
      setTimer(10);
      handleStartTimer();
    }
  };

  const nextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(1);
      setCompletedSets([]);
      setTimer(10);
      setIsTimerRunning(false);
      setShowTimer(false);
    } else {
      // Treino completo
      alert('Parabéns! Treino concluído!');
      navigation.goBack();
    }
  };

  const previousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setCurrentSet(1);
      setCompletedSets([]);
      setTimer(10);
      setIsTimerRunning(false);
      setShowTimer(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderProgressChart = () => {
    const chartData = {
      labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
      datasets: [
        {
          data: [60, 65, 70, 75],
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          strokeWidth: 2
        }
      ]
    };

    return (
      <LineChart
        data={chartData}
        width={width - 80}
        height={200}
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#ffffff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          style: {
            borderRadius: 16
          },
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#007AFF'
          }
        }}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16
        }}
      />
    );
  };

  const renderSeriesGrid = () => {
    const series = Array.from({ length: currentExercise.sets }, (_, index) => {
      const setNumber = index + 1;
      const isCompleted = completedSets.includes(setNumber);
      const isCurrent = setNumber === currentSet;
      const weightKey = `${currentExercise.id}_${setNumber}`;
      
      return (
        <View key={setNumber} style={styles.seriesItem}>
          <View 
            style={[
              styles.seriesCircle,
              isCompleted && styles.seriesCircleCompleted,
              isCurrent && styles.seriesCircleCurrent
            ]}
          >
            {isCompleted ? (
              <Ionicons name="checkmark" size={20} color="#fff" />
            ) : (
              <Text style={[
                styles.seriesCircleText,
                isCurrent && styles.seriesCircleTextCurrent
              ]}>
                {setNumber}
              </Text>
            )}
          </View>
          <Text style={styles.seriesReps}>{currentExercise.reps} reps</Text>
          <View style={styles.weightInputContainer}>
            <Ionicons 
              name="barbell" 
              size={16} 
              color={isCurrent ? "#007AFF" : "#999"} 
              style={styles.weightIcon}
            />
            <TextInput
              style={[
                styles.weightInput,
                isCurrent && styles.weightInputActive
              ]}
              value={weights[weightKey] || ''}
              onChangeText={(text) => setWeights({
                ...weights,
                [weightKey]: text
              })}
              placeholder={currentExercise.weight}
              keyboardType="numeric"
              placeholderTextColor="#999"
              editable={isCurrent}
            />
            <Text style={styles.weightUnit}>kg</Text>
          </View>
        </View>
      );
    });

    if (currentExercise.sets === 4) {
      return (
        <View style={styles.seriesGrid}>
          <View style={styles.seriesRow}>
            {series.slice(0, 2)}
          </View>
          <View style={styles.seriesRow}>
            {series.slice(2, 4)}
          </View>
        </View>
      );
    } else {
      return (
        <View style={styles.seriesContainer}>
          {series}
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>TREINO A</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.exerciseContainer}>
          {/* Nome do Exercício */}
          <View style={styles.exerciseNameSection}>
            <Text style={styles.exerciseName}>{currentExercise.name}</Text>
            <Text style={styles.exerciseDetails}>{currentExercise.sets} séries • {currentExercise.reps} repetições</Text>
          </View>

          {/* Video do Exercício */}
          <View style={styles.videoSection}>
            <View style={styles.videoContainer}>
              <Ionicons name="play-circle" size={60} color="#007AFF" />
              <Text style={styles.videoText}>Vídeo do Exercício</Text>
            </View>
          </View>

          {/* Músculos Ativados */}
          <View style={styles.musclesSection}>
            <Text style={styles.sectionTitle}>Músculos Ativados</Text>
            <View style={styles.muscleImageContainer}>
              <Ionicons name="body" size={60} color="#007AFF" />
              <Text style={styles.muscleImageText}>Imagem dos Músculos</Text>
            </View>
            <View style={styles.muscleTags}>
              {currentExercise.muscles.map((muscle, index) => (
                <View key={index} style={styles.muscleTag}>
                  <Text style={styles.muscleTagText}>{muscle}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Progresso das Séries com Setas */}
          <View style={styles.progressSection}>
            <TouchableOpacity 
              style={[
                styles.progressArrow,
                currentExerciseIndex === 0 && styles.progressArrowDisabled
              ]}
              onPress={previousExercise}
              disabled={currentExerciseIndex === 0}
            >
              <Ionicons 
                name="arrow-back" 
                size={20} 
                color={currentExerciseIndex === 0 ? "#999" : "#007AFF"} 
              />
            </TouchableOpacity>
            
            <Text style={styles.progressText}>
              Faltam {currentExercise.sets - completedSets.length} de {currentExercise.sets} séries
            </Text>
            
            <TouchableOpacity 
              style={[
                styles.progressArrow,
                currentExerciseIndex === exercises.length - 1 && styles.progressArrowDisabled
              ]}
              onPress={nextExercise}
              disabled={currentExerciseIndex === exercises.length - 1}
            >
              <Ionicons 
                name="arrow-forward" 
                size={20} 
                color={currentExerciseIndex === exercises.length - 1 ? "#999" : "#007AFF"} 
              />
            </TouchableOpacity>
          </View>

          {/* Séries */}
          <View style={styles.seriesSection}>
            <Text style={styles.sectionTitle}>Séries</Text>
            {renderSeriesGrid()}
          </View>

          {/* Ver Progresso das Cargas - Texto Simples */}
          <View style={styles.progressTextSection}>
            <TouchableOpacity onPress={() => setShowProgressModal(true)}>
              <Text style={styles.progressTextLink}>Ver progresso das cargas</Text>
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={[
                styles.completeSetButton,
                completedSets.includes(currentSet) && styles.completeSetButtonCompleted,
                showTimer && styles.completeSetButtonWithTimer
              ]}
              onPress={completeSet}
              disabled={completedSets.includes(currentSet)}
            >
              {showTimer ? (
                <View style={styles.timerInButton}>
                  <Ionicons name="time" size={20} color="#fff" />
                  <Text style={styles.timerInButtonText}>{formatTime(timer)}</Text>
                </View>
              ) : (
                <>
                  <Ionicons 
                    name="checkmark" 
                    size={20} 
                    color="#fff" 
                    style={styles.buttonIcon}
                  />
                  <Text style={styles.completeSetButtonText}>
                    {completedSets.includes(currentSet) 
                      ? `Série ${currentSet} Concluída` 
                      : `Concluir Série ${currentSet}`
                    }
                  </Text>
                </>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.nextExerciseButton}
              onPress={nextExercise}
            >
              <Text style={styles.nextExerciseButtonText}>Próximo Exercício</Text>
              <Ionicons 
                name="arrow-forward" 
                size={20} 
                color="#fff" 
                style={styles.buttonIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Progress Modal */}
      <Modal
        visible={showProgressModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowProgressModal(false)}
      >
        <View style={styles.progressModal}>
          <View style={styles.progressModalContent}>
            <View style={styles.progressModalHeader}>
              <Text style={styles.progressModalTitle}>Progresso de Cargas - {currentExercise.name}</Text>
              <TouchableOpacity 
                style={styles.progressModalClose}
                onPress={() => setShowProgressModal(false)}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.progressChart}>
              {renderProgressChart()}
            </View>

            <View style={styles.progressStats}>
              <View style={styles.progressStat}>
                <Text style={styles.progressStatValue}>75kg</Text>
                <Text style={styles.progressStatLabel}>Atual</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.progressStatValue}>60kg</Text>
                <Text style={styles.progressStatLabel}>Inicial</Text>
              </View>
              <View style={styles.progressStat}>
                <Text style={styles.progressStatValue}>+15kg</Text>
                <Text style={styles.progressStatLabel}>Ganho</Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  headerRight: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  exerciseContainer: {
    padding: 20,
  },
  exerciseNameSection: {
    marginBottom: 20,
    alignItems: 'center',
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  exerciseDetails: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  videoSection: {
    marginBottom: 20,
  },
  videoContainer: {
    height: 200,
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  musclesSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  muscleImageContainer: {
    height: 200,
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  muscleImageText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  muscleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  muscleTag: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  muscleTagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  progressArrow: {
    padding: 8,
  },
  progressArrowDisabled: {
    opacity: 0.3,
  },
  progressText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  seriesSection: {
    marginBottom: 20,
  },
  seriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  seriesGrid: {
    marginBottom: 20,
  },
  seriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  seriesItem: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 8,
  },
  seriesCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  seriesCircleCurrent: {
    backgroundColor: '#007AFF',
  },
  seriesCircleCompleted: {
    backgroundColor: '#34C759',
  },
  seriesCircleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  seriesCircleTextCurrent: {
    color: '#fff',
  },
  seriesReps: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  weightInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    minWidth: 80,
  },
  weightIcon: {
    marginRight: 4,
  },
  weightInput: {
    flex: 1,
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    paddingVertical: 2,
  },
  weightInputActive: {
    color: '#333',
  },
  weightUnit: {
    fontSize: 10,
    color: '#666',
    marginLeft: 2,
  },
  progressTextSection: {
    marginBottom: 20,
    alignItems: 'center',
  },
  progressTextLink: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#007AFF',
    textAlign: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtons: {
    gap: 12,
  },
  completeSetButton: {
    backgroundColor: '#34C759',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  completeSetButtonCompleted: {
    backgroundColor: '#28A745',
  },
  completeSetButtonWithTimer: {
    backgroundColor: '#FF9500',
  },
  completeSetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  timerInButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timerInButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  nextExerciseButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
  },
  nextExerciseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  buttonIcon: {
    marginHorizontal: 4,
  },
  progressModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressModalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  progressModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  progressModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  progressModalClose: {
    padding: 4,
  },
  progressChart: {
    marginVertical: 20,
    alignItems: 'center',
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  progressStat: {
    alignItems: 'center',
  },
  progressStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  progressStatLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});

export default WorkoutExecutionScreen;