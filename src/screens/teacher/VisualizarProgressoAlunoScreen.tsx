import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

// Interface para os dados do aluno
interface Aluno {
  id: string;
  nome: string;
  cpf: string;
  idade: number;
  altura: number;
  peso: number;
  objetivo: 'hipertrofia' | 'emagrecimento' | 'força' | 'resistência' | 'saúde';
  condicaoEspecial?: string;
  nivel: 'iniciante' | 'intermediário' | 'avançado';
}

// Interface para os parâmetros da rota
interface VisualizarProgressoAlunoRouteParams {
  aluno: Aluno;
}

const VisualizarProgressoAlunoScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ VisualizarProgressoAluno: VisualizarProgressoAlunoRouteParams }, 'VisualizarProgressoAluno'>>();
  const { aluno } = route.params;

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

  const getObjetivoText = (objetivo: string) => {
    switch (objetivo) {
      case 'hipertrofia':
        return 'Hipertrofia';
      case 'emagrecimento':
        return 'Emagrecimento';
      case 'força':
        return 'Força';
      case 'resistência':
        return 'Resistência';
      case 'saúde':
        return 'Saúde';
      default:
        return objetivo;
    }
  };

  const getObjetivoColor = (objetivo: string) => {
    switch (objetivo) {
      case 'hipertrofia':
        return '#FF6B6B';
      case 'emagrecimento':
        return '#4ECDC4';
      case 'força':
        return '#45B7D1';
      case 'resistência':
        return '#96CEB4';
      case 'saúde':
        return '#FFEAA7';
      default:
        return '#007AFF';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Progresso de {aluno.nome}</Text>
        <Ionicons name="trending-up" size={32} color="white" style={styles.headerIcon} />
      </View>
      
      <ScrollView style={styles.scrollView}>
        {/* Informações do Aluno */}
        <View style={styles.alunoSection}>
          <View style={styles.alunoCard}>
            <View style={styles.alunoHeader}>
              <Text style={styles.alunoNome}>{aluno.nome}</Text>
              <View style={[styles.objetivoTag, { backgroundColor: getObjetivoColor(aluno.objetivo) }]}>
                <Text style={[styles.objetivoText, { color: 'white' }]}>
                  {getObjetivoText(aluno.objetivo)}
                </Text>
              </View>
            </View>
            
            <View style={styles.alunoInfo}>
              <Text style={styles.alunoInfoText}>CPF: {aluno.cpf}</Text>
              <Text style={styles.alunoInfoText}>Idade: {aluno.idade} anos</Text>
              <Text style={styles.alunoInfoText}>Altura: {aluno.altura} cm</Text>
              <Text style={styles.alunoInfoText}>Peso: {aluno.peso} kg</Text>
              <Text style={styles.alunoInfoText}>Nível: {aluno.nivel}</Text>
              {aluno.condicaoEspecial && (
                <Text style={styles.condicaoText}>Condição: {aluno.condicaoEspecial}</Text>
              )}
            </View>
          </View>
        </View>

        {/* Peso Atual e Perda */}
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

        {/* Gráfico */}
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

        {/* Medidas Corporais */}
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

        {/* Estatísticas de Treino */}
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

        {/* Metas */}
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
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  scrollView: { 
    flex: 1 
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
  headerIcon: {
    marginLeft: 12,
  },
  alunoSection: {
    padding: 16,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  alunoCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  alunoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  alunoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  objetivoTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  objetivoText: {
    fontSize: 12,
    fontWeight: '600',
  },
  alunoInfo: {
    gap: 4,
  },
  alunoInfoText: {
    fontSize: 14,
    color: '#666',
  },
  condicaoText: {
    fontSize: 14,
    color: '#FF9500',
    fontWeight: '600',
  },
  statsContainer: { 
    flexDirection: 'row', 
    padding: 20, 
    justifyContent: 'space-between' 
  },
  statCard: { 
    flex: 1, 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginHorizontal: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3.84, 
    elevation: 5 
  },
  statNumber: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#333', 
    marginTop: 5 
  },
  statLabel: { 
    fontSize: 12, 
    color: '#666', 
    textAlign: 'center', 
    marginTop: 5 
  },
  statChange: { 
    fontSize: 12, 
    color: '#34C759', 
    marginTop: 2 
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#333', 
    marginLeft: 20, 
    marginTop: 24, 
    marginBottom: 10 
  },
  chartContainer: { 
    backgroundColor: 'white', 
    borderRadius: 12, 
    marginHorizontal: 20, 
    padding: 10, 
    marginBottom: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3.84, 
    elevation: 5 
  },
  chart: { 
    borderRadius: 16 
  },
  chartStats: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 10 
  },
  chartStat: { 
    alignItems: 'center' 
  },
  chartStatLabel: { 
    fontSize: 12, 
    color: '#666' 
  },
  chartStatValue: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#007AFF' 
  },
  measurementsContainer: { 
    backgroundColor: 'white', 
    borderRadius: 12, 
    marginHorizontal: 20, 
    padding: 10, 
    marginBottom: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3.84, 
    elevation: 5 
  },
  measurementRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  measurementLabel: { 
    fontSize: 14, 
    color: '#333', 
    flex: 1 
  },
  measurementValue: { 
    fontSize: 14, 
    color: '#007AFF', 
    fontWeight: 'bold', 
    flex: 1, 
    textAlign: 'center' 
  },
  measurementChange: { 
    fontSize: 12, 
    color: '#34C759', 
    flex: 1, 
    textAlign: 'right' 
  },
  workoutStatsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginHorizontal: 20, 
    marginBottom: 10 
  },
  workoutStatCard: { 
    flex: 1, 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginHorizontal: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3.84, 
    elevation: 5 
  },
  workoutStatNumber: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#333', 
    marginTop: 5 
  },
  workoutStatLabel: { 
    fontSize: 12, 
    color: '#666', 
    textAlign: 'center', 
    marginTop: 5 
  },
  goalsContainer: { 
    marginHorizontal: 20, 
    marginBottom: 20 
  },
  goalCard: { 
    backgroundColor: 'white', 
    borderRadius: 12, 
    padding: 15, 
    marginBottom: 10, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 3.84, 
    elevation: 5 
  },
  goalHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  goalTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  goalProgress: { 
    fontSize: 14, 
    color: '#007AFF', 
    fontWeight: 'bold' 
  },
  progressBar: { 
    height: 8, 
    backgroundColor: '#E5E5E5', 
    borderRadius: 4, 
    marginBottom: 8, 
    marginTop: 4 
  },
  progressFill: { 
    height: 8, 
    backgroundColor: '#007AFF', 
    borderRadius: 4 
  },
  goalDescription: { 
    fontSize: 12, 
    color: '#666' 
  },
});

export default VisualizarProgressoAlunoScreen;
