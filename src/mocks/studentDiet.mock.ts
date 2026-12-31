import type { StudentDiet } from './student.types';

export const studentDiet: StudentDiet = {
  goal: 'Ganho de massa muscular',
  kcalPerDay: 2800,
  proteinG: 180,
  carbsG: 350,
  fatG: 90,
  meals: [
    {
      name: 'Café da manhã',
      time: '07:00',
      options: {
        A: [
          { name: 'Aveia', qty: '50 g', kcal: 180 },
          { name: 'Banana', qty: '1 unidade', kcal: 105 },
          { name: 'Leite desnatado', qty: '200 ml', kcal: 120 },
          { name: 'Ovo cozido', qty: '1 unidade', kcal: 70 },
        ],
        B: [
          { name: 'Pão integral', qty: '2 fatias', kcal: 140 },
          { name: 'Ovos mexidos', qty: '2 unidades', kcal: 180 },
          { name: 'Mamão', qty: '1 fatia', kcal: 60 },
          { name: 'Café com leite', qty: '200 ml', kcal: 90 },
        ],
        C: [
          { name: 'Tapioca', qty: '1 unidade média', kcal: 150 },
          { name: 'Queijo branco', qty: '40 g', kcal: 100 },
          { name: 'Iogurte natural', qty: '170 g', kcal: 110 },
          { name: 'Morangos', qty: '100 g', kcal: 35 },
        ],
      },
    },
    {
      name: 'Lanche da manhã',
      time: '10:00',
      options: {
        A: [
          { name: 'Castanha do Pará', qty: '10 unidades', kcal: 120 },
          { name: 'Maçã', qty: '1 unidade', kcal: 80 },
        ],
        B: [
          { name: 'Iogurte grego', qty: '1 pote', kcal: 130 },
          { name: 'Granola', qty: '20 g', kcal: 80 },
        ],
        C: [
          { name: 'Whey protein', qty: '30 g', kcal: 120 },
          { name: 'Banana', qty: '1 unidade', kcal: 105 },
        ],
      },
    },
    {
      name: 'Almoço',
      time: '12:30',
      options: {
        A: [
          { name: 'Frango grelhado', qty: '150 g', kcal: 250 },
          { name: 'Arroz integral', qty: '100 g', kcal: 120 },
          { name: 'Batata doce', qty: '100 g', kcal: 155 },
          { name: 'Brócolis', qty: '100 g', kcal: 35 },
          { name: 'Azeite de oliva', qty: '1 colher de sopa', kcal: 90 },
        ],
        B: [
          { name: 'Carne magra', qty: '150 g', kcal: 280 },
          { name: 'Arroz branco', qty: '100 g', kcal: 130 },
          { name: 'Feijão', qty: '1 concha', kcal: 110 },
          { name: 'Salada verde', qty: 'à vontade', kcal: 30 },
        ],
        C: [
          { name: 'Tilápia', qty: '180 g', kcal: 220 },
          { name: 'Macarrão integral', qty: '120 g', kcal: 180 },
          { name: 'Legumes no vapor', qty: '150 g', kcal: 60 },
          { name: 'Azeite de oliva', qty: '1 colher de sopa', kcal: 90 },
        ],
      },
    },
    {
      name: 'Lanche da tarde',
      time: '16:00',
      options: {
        A: [
          { name: 'Iogurte grego', qty: '200 g', kcal: 120 },
          { name: 'Granola', qty: '30 g', kcal: 120 },
          { name: 'Mel', qty: '1 colher de sopa', kcal: 60 },
        ],
        B: [
          { name: 'Sanduíche de frango', qty: '1 unidade', kcal: 280 },
        ],
        C: [
          { name: 'Vitamina de banana com aveia', qty: '300 ml', kcal: 300 },
        ],
      },
    },
    {
      name: 'Jantar',
      time: '19:30',
      options: {
        A: [
          { name: 'Salmão', qty: '120 g', kcal: 200 },
          { name: 'Quinoa', qty: '80 g', kcal: 120 },
          { name: 'Abobrinha', qty: '100 g', kcal: 20 },
          { name: 'Abacate', qty: '50 g', kcal: 120 },
        ],
        B: [
          { name: 'Omelete', qty: '3 ovos', kcal: 240 },
          { name: 'Salada com grão-de-bico', qty: '1 prato', kcal: 200 },
        ],
        C: [
          { name: 'Frango desfiado', qty: '150 g', kcal: 240 },
          { name: 'Purê de mandioquinha', qty: '120 g', kcal: 130 },
          { name: 'Salada verde', qty: 'à vontade', kcal: 30 },
        ],
      },
    },
  ],
  notes: [
    'Beber pelo menos 3 litros de água por dia.',
    'Consumir frutas e verduras variadas.',
    'Evitar alimentos processados.',
    'Fazer as refeições nos horários indicados.',
    'Suplementar com vitamina D se necessário.',
  ],
  tips: [
    'Mantenha a consistência na alimentação.',
    'Varie os alimentos para obter todos os nutrientes.',
    'Prepare as refeições com antecedência.',
    'Mantenha um diário alimentar.',
    'Consulte um nutricionista regularmente.',
  ],
};

/**
 * Refeições marcadas como feitas hoje (só em memória: some ao fechar o app).
 * Chave: índice da refeição; valor: opção escolhida.
 */
export const dietDoneToday: Record<number, 'A' | 'B' | 'C'> = {};
