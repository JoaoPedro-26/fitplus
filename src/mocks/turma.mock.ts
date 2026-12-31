import type { ClassPost } from './student.types';

// Dados de exemplo da Turma. Ficam só em memória: publicações, aplausos e
// comentários feitos no app somem ao fechá-lo (não há banco de dados).

export const turmaInfo = {
  teacher: 'Prof. Carlos',
  students: 18,
  notice: 'Sábado tem aulão no parque às 9h. Confirme presença.',
};

export const turmaState = {
  goingToEvent: false,
  joinedChallenge: false,
  posts: [
    {
      id: 'p1',
      author: 'Maria Santos',
      when: 'há 20 min',
      text: 'Consegui completar o Treino B sem pular o descanso.',
      claps: 8,
      clappedByMe: false,
      comments: [
        { id: 'c1', author: 'João Silva', text: 'Boa, Maria!' },
        { id: 'c2', author: 'Prof. Carlos', text: 'Ótima constância. Semana que vem ajustamos a carga.' },
      ],
    },
    {
      id: 'p2',
      author: 'Pedro Costa',
      when: 'há 2 h',
      text: 'Alguém treina pernas amanhã às 7h?',
      claps: 3,
      clappedByMe: false,
      comments: [
        { id: 'c3', author: 'Ana Oliveira', text: 'Eu! Te encontro lá.' },
        { id: 'c4', author: 'Maria Santos', text: 'Amanhã não consigo, quinta sim.' },
        { id: 'c5', author: 'João Silva', text: 'Bora!' },
        { id: 'c6', author: 'Pedro Costa', text: 'Fechado, 7h na entrada.' },
      ],
    },
  ] as ClassPost[],
};

export const challenge = {
  title: 'Desafio de janeiro',
  description: '12 treinos no mês. Vale constância, não carga.',
  goal: 12,
  done: 0,
  startsAt: 'Começa em 1º de janeiro',
  participants: ['Ana Oliveira', 'Maria Santos', 'Pedro Costa'],
};

let nextId = 100;
export const newId = (prefix: string) => `${prefix}${nextId++}`;
