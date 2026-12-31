export * from './types';
export { mockStudents } from './students.mock';
export { mariaSantosProfessorDiet, mockStudentDiet } from './diets.mock';
export {
  mockTrainingExercises,
  mockWorkoutExecutionExercises,
  mockWorkoutDetailExercises,
} from './exercises.mock';
export { mockWorkouts } from './workouts.mock';
export { mockWeightChartData, mockChartConfig } from './progress.mock';

// Área do aluno (novo visual)
export * from './student.types';
export { studentProfile, homeSummary, studentProgress, br, formatToday, formatIsoDate } from './student.mock';
export {
  methodInfo,
  methodOrder,
  studentWorkouts,
  todayWorkoutId,
  findWorkout,
  findExercise,
  loadHistory,
  myLoadsOrder,
} from './studentWorkouts.mock';
export { studentDiet, dietDoneToday } from './studentDiet.mock';
export { turmaInfo, turmaState, challenge, newId } from './turma.mock';
export { sessionsInPeriod, loadStats, shortDate } from './loads';
export type { LoadPeriod } from './loads';
