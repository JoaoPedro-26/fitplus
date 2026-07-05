import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
