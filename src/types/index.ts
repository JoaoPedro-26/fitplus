export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  goal: 'lose_weight' | 'gain_muscle' | 'maintain' | 'improve_strength';
  experience: 'beginner' | 'intermediate' | 'advanced';
  createdAt: Date;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  videoUrl?: string;
  imageUrl?: string;
  hasDropSet?: boolean;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  exercises: WorkoutExercise[];
  duration: number; // em minutos
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  muscleGroups: MuscleGroup[];
  createdAt: Date;
}

export interface WorkoutExercise {
  exercise: Exercise;
  sets: number;
  reps: number;
  weight?: number; // em kg
  restTime: number; // em segundos
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  exercises: SessionExercise[];
  notes?: string;
}

export interface SessionExercise {
  exerciseId: string;
  sets: SessionSet[];
}

export interface SessionSet {
  setNumber: number;
  reps: number;
  weight: number;
  completed: boolean;
}

export interface Progress {
  id: string;
  userId: string;
  date: Date;
  weight: number;
  bodyFat?: number;
  measurements: BodyMeasurements;
  notes?: string;
}

export interface BodyMeasurements {
  chest: number;
  waist: number;
  hips: number;
  biceps: number;
  thighs: number;
  calves: number;
}

export type MuscleGroup = 
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'legs'
  | 'abs'
  | 'glutes'
  | 'calves'
  | 'full_body';

export type Equipment = 
  | 'barbell'
  | 'dumbbell'
  | 'kettlebell'
  | 'cable'
  | 'machine'
  | 'bodyweight'
  | 'resistance_band'
  | 'medicine_ball'
  | 'stability_ball'
  | 'foam_roller';

export interface AppSettings {
  theme: 'light' | 'dark';
  notifications: boolean;
  units: 'metric' | 'imperial';
  language: 'pt-BR' | 'en-US';
}

// Navigation Types
export type RootStackParamList = {
  RoleSelection: undefined;
  Login: { role: 'professor' | 'aluno' };
  ProfessorTabs: undefined;
  AlunoTabs: undefined;
  WorkoutDetail: undefined;
  ExerciseDetail: undefined;
  MontarTreino: undefined;
  MontarTreinoAluno: undefined;
  MontarDieta: undefined;
  CadastrarAluno: undefined;
  VisualizarProgressoAluno: undefined;
  RegistrarProgressoAluno: undefined;
};

export type ProfessorStackParamList = {
  Home: undefined;
  ProgressoAluno: undefined;
  MontarTreino: undefined;
  MontarTreinoAluno: undefined;
  MontarDieta: undefined;
  CadastrarAluno: undefined;
  VisualizarProgressoAluno: undefined;
  RegistrarProgressoAluno: undefined;
};

export type AlunoStackParamList = {
  Home: undefined;
  WorkoutExecution: undefined;
};

export type WorkoutsStackParamList = {
  Workouts: undefined;
  WorkoutExecution: undefined;
}; 