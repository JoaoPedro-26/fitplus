// Tipos dos dados de exemplo da área do aluno (novo visual).

export type TrainingMethod = 'normal' | 'progressao' | 'dropset' | 'biset' | 'pico';

export interface MethodInfo {
  name: string;
  /** Nome curto para etiquetas: "Normal", "Drop set"... */
  tag: string;
  /** Explicação curta (guia de métodos) */
  short: string;
  /** Como fazer, mostrado na execução */
  how: string;
  example: string;
  /** Passo a passo, mostrado em "O que é?" */
  steps: string[];
}

/** Uma linha da tabela de séries na execução. */
export interface StudentSetLine {
  /** "1", "2", "Drop 1", "1A"... */
  label: string;
  /** O que fazer: "8 a 12 reps", "sem descanso"... */
  target: string;
  /** Carga sugerida em kg, ou "corpo" */
  kg: string;
  /** Descanso depois desta linha, em segundos (0 = segue direto) */
  restAfter: number;
}

export interface StudentExercise {
  id: string;
  name: string;
  method: TrainingMethod;
  /** "4 x 8 a 12" */
  summary: string;
  /** "60 kg" */
  loadLabel: string;
  /** Descanso padrão entre séries, em segundos */
  restSeconds: number;
  muscles: string[];
  howTo: string[];
  /** Dica curta abaixo da tabela de séries */
  note: string;
  /** Atenção mostrada na tela de vídeo */
  videoTip: string;
  lines: StudentSetLine[];
}

export interface StudentWorkout {
  id: string;
  letter: string;
  name: string;
  level: string;
  description: string;
  durationMin: number;
  blocksLabel: string;
  tips: string;
  exercises: StudentExercise[];
}

export interface LoadSession {
  /** Data ISO (AAAA-MM-DD) */
  date: string;
  reps: string;
  maxKg: number;
}

export interface StudentProfile {
  name: string;
  firstName: string;
  email: string;
  level: string;
  age: number;
  weightKg: number;
  heightM: number;
  goal: string;
  totalWorkouts: number;
  totalHours: number;
  streakDays: number;
}

export interface DietFood {
  name: string;
  qty: string;
  kcal: number;
}

export interface DietMeal {
  name: string;
  time: string;
  options: { A: DietFood[]; B: DietFood[]; C: DietFood[] };
}

export interface StudentDiet {
  goal: string;
  kcalPerDay: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  meals: DietMeal[];
  notes: string[];
  tips: string[];
}

export interface ClassComment {
  id: string;
  author: string;
  text: string;
}

export interface ClassPost {
  id: string;
  author: string;
  when: string;
  text: string;
  claps: number;
  clappedByMe: boolean;
  comments: ClassComment[];
  /** Treino anexado, ex.: "Peito e Tríceps, 43 min" */
  workout?: string;
}
