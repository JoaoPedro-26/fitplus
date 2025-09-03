import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';

const ProgressScreen = () => {
  const navigation = useNavigation();
  
  // Dados mockados para o gráfico de evolução do peso
  const weightData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        data: [78.2, 77.8, 77.1, 76.5, 75.9, 75.5],
        color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#007AFF',
    },
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Meu Progresso</Text>
          <Ionicons name="trending-up" size={32} color="white" style={styles.headerIcon} />
        </View>

        {/* Current Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="scale" size={24} color="#007AFF" />
            <Text style={styles.statNumber}>75.5 kg</Text>
            <Text style={styles.statLabel}>Peso Atual</Text>
            <Text style={styles.statChange}>-2.3 kg este mês</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="body" size={24} color="#34C759" />
            <Text style={styles.statNumber}>18%</Text>
            <Text style={styles.statLabel}>Gordura Corporal</Text>
            <Text style={styles.statChange}>-1.2% este mês</Text>
          </View>
        </View>

        {/* Progress Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Evolução do Peso</Text>
          <View style={styles.chartContainer}>
            <LineChart
              data={weightData}
              width={Dimensions.get('window').width - 40}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
            <View style={styles.chartStats}>
              <View style={styles.chartStat}>
                <Text style={styles.chartStatLabel}>Peso Inicial</Text>
                <Text style={styles.chartStatValue}>78.2 kg</Text>
              </View>
              <View style={styles.chartStat}>
                <Text style={styles.chartStatLabel}>Peso Atual</Text>
                <Text style={styles.chartStatValue}>75.5 kg</Text>
              </View>
              <View style={styles.chartStat}>
                <Text style={styles.chartStatLabel}>Perda Total</Text>
                <Text style={styles.chartStatValue}>-2.7 kg</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Measurements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medidas Corporais</Text>
          <View style={styles.measurementsContainer}>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Peito</Text>
              <Text style={styles.measurementValue}>105 cm</Text>
              <Text style={styles.measurementChange}>+2 cm</Text>
            </View>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Cintura</Text>
              <Text style={styles.measurementValue}>82 cm</Text>
              <Text style={styles.measurementChange}>-3 cm</Text>
            </View>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Braços</Text>
              <Text style={styles.measurementValue}>35 cm</Text>
              <Text style={styles.measurementChange}>+1 cm</Text>
            </View>
            <View style={styles.measurementRow}>
              <Text style={styles.measurementLabel}>Coxas</Text>
              <Text style={styles.measurementValue}>58 cm</Text>
              <Text style={styles.measurementChange}>+2 cm</Text>
            </View>
          </View>
        </View>

        {/* Workout Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estatísticas de Treino</Text>
          <View style={styles.workoutStatsContainer}>
            <View style={styles.workoutStatCard}>
              <Ionicons name="calendar" size={24} color="#FF9500" />
              <Text style={styles.workoutStatNumber}>24</Text>
              <Text style={styles.workoutStatLabel}>Treinos este mês</Text>
            </View>
            <View style={styles.workoutStatCard}>
              <Ionicons name="time" size={24} color="#34C759" />
              <Text style={styles.workoutStatNumber}>18h</Text>
              <Text style={styles.workoutStatLabel}>Tempo total</Text>
            </View>
            <View style={styles.workoutStatCard}>
              <Ionicons name="trophy" size={24} color="#FF3B30" />
              <Text style={styles.workoutStatNumber}>15</Text>
              <Text style={styles.workoutStatLabel}>Dias seguidos</Text>
            </View>
          </View>
        </View>

        {/* Goals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Metas</Text>
          <View style={styles.goalsContainer}>
            <View style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <Text style={styles.goalTitle}>Peso Ideal</Text>
                <Text style={styles.goalProgress}>70%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '70%' }]} />
              </View>
              <Text style={styles.goalDescription}>Meta: 70 kg • Atual: 75.5 kg</Text>
            </View>
            <View style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <Text style={styles.goalTitle}>Gordura Corporal</Text>
                <Text style={styles.goalProgress}>85%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '85%' }]} />
              </View>
              <Text style={styles.goalDescription}>Meta: 15% • Atual: 18%</Text>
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
    paddingTop: 40,
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  headerIcon: {
    marginLeft: 12,
  },
  backButton: {
    marginRight: 12,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statChange: {
    fontSize: 12,
    color: '#34C759',
    marginTop: 4,
    fontWeight: '600',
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
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },

  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  chartStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingHorizontal: 8,
  },
  chartStat: {
    alignItems: 'center',
  },
  chartStatLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  chartStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  measurementsContainer: {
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
  measurementRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  measurementLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  measurementValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  measurementChange: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
  },
  workoutStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  workoutStatCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  workoutStatNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
  workoutStatLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  goalsContainer: {
    gap: 16,
  },
  goalCard: {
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
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  goalProgress: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  goalDescription: {
    fontSize: 14,
    color: '#666',
  },
});

export default ProgressScreen; 