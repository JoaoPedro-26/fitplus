/** Abas do aluno. */
export type AlunoTabParamList = {
  Home: undefined;
  Workouts: undefined;
  Class: undefined;
  Progress: undefined;
  Profile: undefined;
};

/** Mantido por compatibilidade: as abas do aluno agora são telas simples. */
export type AlunoStackParamList = AlunoTabParamList;

/** Mantido por compatibilidade. */
export type WorkoutsStackParamList = {
  Workouts: undefined;
};
