import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
    alignItems: 'center',
    justifyContent: 'center',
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

