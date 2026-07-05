import type {
  MockTrainingExercise,
  MockWorkoutDetailExercise,
  MockWorkoutExecutionExercise,
} from './types';

export const mockTrainingExercises: MockTrainingExercise[] = [
  {
    id: '1',
    nome: 'Supino Reto',
    grupoMuscular: 'Peito',
    descricao: 'Exercício para desenvolvimento do peitoral',
  },
  {
    id: '2',
    nome: 'Agachamento',
    grupoMuscular: 'Pernas',
    descricao: 'Exercício composto para pernas',
  },
  {
    id: '3',
    nome: 'Remada Curvada',
    grupoMuscular: 'Costas',
    descricao: 'Exercício para desenvolvimento das costas',
  },
  {
    id: '4',
    nome: 'Desenvolvimento Militar',
    grupoMuscular: 'Ombros',
    descricao: 'Exercício para desenvolvimento dos ombros',
  },
  {
    id: '5',
    nome: 'Rosca Direta',
    grupoMuscular: 'Bíceps',
    descricao: 'Exercício para desenvolvimento do bíceps',
  },
];

export const mockWorkoutExecutionExercises: MockWorkoutExecutionExercise[] = [
    {
      id: '1',
      name: 'Supino Reto',
      sets: 4,
      reps: '8-12',
      weight: '60kg',
      restTime: 90,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Peitoral Maior', 'Tríceps', 'Deltóide Anterior'],
      tips: [
        'Mantenha os pés firmes no chão',
        'Contraia o abdômen durante todo o movimento',
        'Mantenha os cotovelos próximos ao corpo',
        'Empurre com força explosiva na subida'
      ]
    },
    {
      id: '2',
      name: 'Supino Inclinado',
      sets: 3,
      reps: '10-12',
      weight: '45kg',
      restTime: 90,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Peitoral Maior', 'Deltóide Anterior'],
      tips: [
        'Ajuste o banco em 30-45 graus',
        'Foque no movimento controlado',
        'Mantenha os ombros estáveis',
        'Respire profundamente entre as séries'
      ]
    },
    {
      id: '3',
      name: 'Flexão de Braço',
      sets: 3,
      reps: '15-20',
      weight: 'Peso corporal',
      restTime: 60,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Peitoral Maior', 'Tríceps', 'Core'],
      tips: [
        'Mantenha o corpo alinhado',
        'Desça até quase tocar o chão',
        'Empurre com força na subida',
        'Mantenha o core contraído'
      ]
    },
    {
      id: '4',
      name: 'Extensão de Tríceps',
      sets: 3,
      reps: '12-15',
      weight: '20kg',
      restTime: 60,
      videoUrl: '',
      muscleImage: '',
      muscles: ['Tríceps', 'Deltóide Posterior'],
      tips: [
        'Mantenha os cotovelos fixos',
        'Foque no movimento do tríceps',
        'Desça com controle',
        'Estenda completamente na subida'
      ]
    }
];

export const mockWorkoutDetailExercises: MockWorkoutDetailExercise[] = [
    {
      id: '1',
      name: 'Supino Reto',
      sets: 4,
      reps: '8-12',
      weight: '60kg',
      rest: '90s',
    },
    {
      id: '2',
      name: 'Supino Inclinado',
      sets: 3,
      reps: '10-12',
      weight: '45kg',
      rest: '90s',
    },
    {
      id: '3',
      name: 'Flexão de Braço',
      sets: 3,
      reps: '15-20',
      weight: 'Peso corporal',
      rest: '60s',
    },
    {
      id: '4',
      name: 'Extensão de Tríceps',
      sets: 3,
      reps: '12-15',
      weight: '20kg',
      rest: '60s',
    },
];
