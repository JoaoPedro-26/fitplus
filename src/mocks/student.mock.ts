import type { StudentProfile } from './student.types';

export const studentProfile: StudentProfile = {
  name: 'João Pedro',
  firstName: 'João',
  email: 'joao.pedro@email.com',
  level: 'intermediário',
  age: 28,
  weightKg: 75.5,
  heightM: 1.75,
  goal: 'Ganhar massa',
  totalWorkouts: 156,
  totalHours: 89,
  streakDays: 12,
};

export const homeSummary = {
  workoutsThisWeek: 5,
  avgMinutes: 45,
  streakDays: 12,
  nextMeal: 'lanche, 10:00',
  tip: 'Beba água a cada 15 a 20 minutos de treino.',
  recent: [{ workoutId: 'B', name: 'B: Costas e Bíceps', when: 'Ontem, 15:00. 50 min' }],
};

export const studentProgress = {
  weightKg: 75.5,
  weightChangeMonth: '-2,3 kg no mês',
  bodyFatPct: 18,
  bodyFatChangeMonth: '-1,2% no mês',
  weightHistory: [78.2, 77.6, 77.0, 76.4, 75.9, 75.5],
  weightLabels: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun'],
  startWeight: 78.2,
  measurements: [
    { name: 'Peito', value: '105 cm (+2)' },
    { name: 'Cintura', value: '82 cm (-3)' },
    { name: 'Braços', value: '35 cm (+1)' },
    { name: 'Coxas', value: '58 cm (+2)' },
  ],
  month: { workouts: 24, hours: 18, streak: 15 },
  goals: [
    { name: 'Peso ideal', pct: 70, detail: 'Meta 70 kg, atual 75,5 kg' },
    { name: 'Gordura corporal', pct: 85, detail: 'Meta 15%, atual 18%' },
  ],
};

/** Formata número no padrão brasileiro (vírgula decimal). */
export const br = (n: number, decimals = 1) => (Number.isInteger(n) ? String(n) : n.toFixed(decimals).replace('.', ','));

const WEEKDAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** "Quarta, 30 de dezembro" (sem depender de Intl, que varia entre motores JS). */
export const formatToday = (d = new Date()) => `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;

/** "28 de dezembro" a partir de AAAA-MM-DD. */
export const formatIsoDate = (iso: string) => {
  const [, m, d] = iso.split('-').map(Number);
  return `${d} de ${MONTHS[m - 1]}`;
};
