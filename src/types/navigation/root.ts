import type { NavigatorScreenParams } from '@react-navigation/native';
import type { AlunoTabParamList } from './aluno';

export type RootStackParamList = {
  RoleSelection: undefined;
  Login: { role: 'professor' | 'aluno' };
  ProfessorTabs: undefined;
  AlunoTabs: NavigatorScreenParams<AlunoTabParamList> | undefined;

  // Aluno: treinos
  WorkoutDetail: { workoutId: string };
  ExerciseDetail: { exerciseId: string; exerciseName: string };
  WorkoutExecution: { workoutId: string };
  WorkoutDone: { workoutId: string; minutes: number; sets: number };
  ExerciseVideo: { title: string; tip?: string };
  MethodGuide: undefined;
  LoadHistory: { exerciseId: string };
  MyLoads: undefined;

  // Aluno: dieta
  Diet: undefined;
  DietMeal: { mealIndex: number };
  DietNotes: undefined;

  // Aluno: turma
  NewPost: { attachWorkout?: string } | undefined;
  PostComments: { postId: string };
  Challenge: undefined;

  // Professor
  MontarTreino: undefined;
  MontarTreinoAluno: undefined;
  MontarDieta: undefined;
  CadastrarAluno: undefined;
  VisualizarProgressoAluno: undefined;
  RegistrarProgressoAluno: undefined;
};
