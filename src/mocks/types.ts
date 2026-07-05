export type StudentObjective =
  | 'hipertrofia'
  | 'emagrecimento'
  | 'força'
  | 'resistência'
  | 'saúde';

export type StudentLevel = 'iniciante' | 'intermediário' | 'avançado';

export interface MockAlimento {
  nome: string;
  quantidade: string;
  calorias: number;
}

export interface MockRefeicaoOpcoes {
  A: MockAlimento[];
  B: MockAlimento[];
  C: MockAlimento[];
}

export interface MockProfessorRefeicao {
  nome: string;
  horario: string;
  opcoes: MockRefeicaoOpcoes;
}

export interface MockProfessorDiet {
  refeicoes: MockProfessorRefeicao[];
  observacoes: string;
}

export interface MockStudent {
  id: string;
  nome: string;
  cpf: string;
  idade: number;
  altura: number;
  peso: number;
  objetivo: StudentObjective;
  nivel: StudentLevel;
  condicaoEspecial?: string;
  dieta: MockProfessorDiet | null;
}

export interface MockTrainingExercise {
  id: string;
  nome: string;
  grupoMuscular: string;
  descricao: string;
  imagem?: string;
}

export interface MockWorkoutExecutionExercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: string;
  restTime: number;
  videoUrl: string;
  muscleImage: string;
  muscles: string[];
  tips: string[];
}

export interface MockWorkoutDetailExercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: string;
  rest: string;
}
