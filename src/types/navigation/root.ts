export type RootStackParamList = {
  RoleSelection: undefined;
  Login: { role: 'professor' | 'aluno' };
  ProfessorTabs: undefined;
  AlunoTabs: undefined;
  WorkoutDetail: { workoutId: string };
  ExerciseDetail: { exerciseId: string; exerciseName: string };
  MontarTreino: undefined;
  MontarTreinoAluno: undefined;
  MontarDieta: undefined;
  CadastrarAluno: undefined;
  VisualizarProgressoAluno: undefined;
  RegistrarProgressoAluno: undefined;
};
