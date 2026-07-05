import React from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';
import { mockWeightChartData, mockChartConfig } from '../../../mocks';
import { styles } from './ProgressScreen.styles';

const ProgressScreen = () => {
  const navigation = useNavigation();

  const weightData = mockWeightChartData;
  const chartConfig = mockChartConfig;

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

export default ProgressScreen; 