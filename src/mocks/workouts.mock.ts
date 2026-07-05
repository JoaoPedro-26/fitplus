import type { Workout } from '../types';

export const mockWorkouts: Workout[] = [
    {
      id: '1',
      name: 'Treino A - Peito e Tríceps',
      description: 'Foco em desenvolvimento de força e hipertrofia do peitoral e tríceps',
      difficulty: 'intermediate',
      duration: 45,
      exercises: [
        { 
          exercise: {
            id: '1',
            name: 'Supino Reto',
            description: 'Exercício para peito',
            muscleGroup: 'chest',
            equipment: ['barbell'],
            difficulty: 'intermediate',
            instructions: ['Mantenha os pés firmes no chão']
          },
          sets: 4,
          reps: 12,
          weight: 60,
          restTime: 90
        },
        { 
          exercise: {
            id: '2',
            name: 'Supino Inclinado',
            description: 'Exercício para peito superior',
            muscleGroup: 'chest',
            equipment: ['barbell'],
            difficulty: 'intermediate',
            instructions: ['Ajuste o banco em 30-45 graus']
          },
          sets: 3,
          reps: 12,
          weight: 45,
          restTime: 90
        },
        { 
          exercise: {
            id: '3',
            name: 'Flexão de Braço',
            description: 'Exercício com peso corporal',
            muscleGroup: 'chest',
            equipment: ['bodyweight'],
            difficulty: 'beginner',
            instructions: ['Mantenha o corpo em linha reta']
          },
          sets: 3,
          reps: 20,
          weight: undefined,
          restTime: 60
        },
        { 
          exercise: {
            id: '4',
            name: 'Extensão de Tríceps',
            description: 'Exercício para tríceps',
            muscleGroup: 'triceps',
            equipment: ['cable'],
            difficulty: 'intermediate',
            instructions: ['Mantenha os cotovelos fixos']
          },
          sets: 3,
          reps: 15,
          weight: 20,
          restTime: 60
        },
      ],
      muscleGroups: ['chest', 'triceps'],
      createdAt: new Date(),
    },
    {
      id: '2',
      name: 'Treino B - Costas e Bíceps',
      description: 'Desenvolvimento da força e volume da parte superior das costas',
      difficulty: 'intermediate',
      duration: 50,
      exercises: [
        { 
          exercise: {
            id: '5',
            name: 'Puxada na Frente',
            description: 'Exercício para costas',
            muscleGroup: 'back',
            equipment: ['cable'],
            difficulty: 'intermediate',
            instructions: ['Puxe a barra em direção ao peito']
          },
          sets: 4,
          reps: 12,
          weight: 50,
          restTime: 90
        },
        { 
          exercise: {
            id: '6',
            name: 'Remada Curvada',
            description: 'Exercício para costas',
            muscleGroup: 'back',
            equipment: ['barbell'],
            difficulty: 'intermediate',
            instructions: ['Mantenha as costas retas']
          },
          sets: 3,
          reps: 12,
          weight: 40,
          restTime: 90
        },
        { 
          exercise: {
            id: '7',
            name: 'Rosca Direta',
            description: 'Exercício para bíceps',
            muscleGroup: 'biceps',
            equipment: ['barbell'],
            difficulty: 'beginner',
            instructions: ['Mantenha os cotovelos fixos']
          },
          sets: 3,
          reps: 15,
          weight: 25,
          restTime: 60
        },
        { 
          exercise: {
            id: '8',
            name: 'Rosca Martelo',
            description: 'Exercício para bíceps',
            muscleGroup: 'biceps',
            equipment: ['dumbbell'],
            difficulty: 'beginner',
            instructions: ['Mantenha os pulsos neutros']
          },
          sets: 3,
          reps: 15,
          weight: 15,
          restTime: 60
        },
      ],
      muscleGroups: ['back', 'biceps'],
      createdAt: new Date(),
    },
    {
      id: '3',
      name: 'Treino C - Pernas',
      description: 'Treino completo para desenvolvimento das pernas',
      difficulty: 'advanced',
      duration: 60,
      exercises: [
        { 
          exercise: {
            id: '9',
            name: 'Agachamento',
            description: 'Exercício para pernas',
            muscleGroup: 'legs',
            equipment: ['barbell'],
            difficulty: 'advanced',
            instructions: ['Mantenha o peito erguido']
          },
          sets: 4,
          reps: 12,
          weight: 80,
          restTime: 120
        },
        { 
          exercise: {
            id: '10',
            name: 'Leg Press',
            description: 'Exercício para pernas',
            muscleGroup: 'legs',
            equipment: ['machine'],
            difficulty: 'intermediate',
            instructions: ['Ajuste a posição dos pés']
          },
          sets: 3,
          reps: 12,
          weight: 100,
          restTime: 90
        },
        { 
          exercise: {
            id: '11',
            name: 'Extensão de Pernas',
            description: 'Exercício para quadríceps',
            muscleGroup: 'legs',
            equipment: ['machine'],
            difficulty: 'beginner',
            instructions: ['Foque no movimento controlado']
          },
          sets: 3,
          reps: 15,
          weight: 60,
          restTime: 60
        },
        { 
          exercise: {
            id: '12',
            name: 'Flexão de Pernas',
            description: 'Exercício para posterior',
            muscleGroup: 'legs',
            equipment: ['machine'],
            difficulty: 'beginner',
            instructions: ['Mantenha o quadril estável']
          },
          sets: 3,
          reps: 15,
          weight: 50,
          restTime: 60
        },
      ],
      muscleGroups: ['legs'],
      createdAt: new Date(),
    },
];
