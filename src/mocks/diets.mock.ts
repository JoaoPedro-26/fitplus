import type { MockProfessorDiet } from './types';

export const mariaSantosProfessorDiet: MockProfessorDiet = {
    refeicoes: [
      {
        nome: 'Café da manhã',
        horario: '07:00',
        opcoes: {
          A: [
            { nome: 'Aveia', quantidade: '50g', calorias: 180 },
            { nome: 'Banana', quantidade: '1 unidade', calorias: 105 },
            { nome: 'Leite desnatado', quantidade: '200ml', calorias: 120 },
            { nome: 'Ovo cozido', quantidade: '1 unidade', calorias: 70 },
          ],
          B: [
            { nome: 'Pão integral', quantidade: '2 fatias', calorias: 160 },
            { nome: 'Queijo branco', quantidade: '30g', calorias: 90 },
            { nome: 'Café com leite', quantidade: '200ml', calorias: 80 },
            { nome: 'Mamão', quantidade: '1 fatia', calorias: 60 },
          ],
          C: [
            { nome: 'Granola', quantidade: '40g', calorias: 160 },
            { nome: 'Iogurte natural', quantidade: '150g', calorias: 90 },
            { nome: 'Morango', quantidade: '100g', calorias: 50 },
            { nome: 'Chia', quantidade: '10g', calorias: 45 },
          ]
        }
      },
      {
        nome: 'Lanche da manhã',
        horario: '10:00',
        opcoes: {
          A: [
            { nome: 'Iogurte natural', quantidade: '150g', calorias: 90 },
            { nome: 'Castanhas', quantidade: '10 unidades', calorias: 100 },
            { nome: 'Maçã', quantidade: '1 unidade', calorias: 80 },
          ],
          B: [
            { nome: 'Smoothie de frutas', quantidade: '250ml', calorias: 120 },
            { nome: 'Amêndoas', quantidade: '8 unidades', calorias: 80 },
          ],
          C: [
            { nome: 'Chá verde', quantidade: '200ml', calorias: 0 },
            { nome: 'Biscoito integral', quantidade: '2 unidades', calorias: 90 },
            { nome: 'Uva', quantidade: '100g', calorias: 70 },
          ]
        }
      },
      {
        nome: 'Almoço',
        horario: '12:30',
        opcoes: {
          A: [
            { nome: 'Arroz integral', quantidade: '100g', calorias: 120 },
            { nome: 'Feijão', quantidade: '80g', calorias: 90 },
            { nome: 'Frango grelhado', quantidade: '150g', calorias: 250 },
            { nome: 'Salada de alface', quantidade: '50g', calorias: 15 },
            { nome: 'Tomate', quantidade: '30g', calorias: 10 },
            { nome: 'Cenoura ralada', quantidade: '40g', calorias: 20 },
          ],
          B: [
            { nome: 'Batata doce', quantidade: '120g', calorias: 130 },
            { nome: 'Atum grelhado', quantidade: '120g', calorias: 200 },
            { nome: 'Brócolis', quantidade: '80g', calorias: 35 },
            { nome: 'Abobrinha', quantidade: '60g', calorias: 25 },
            { nome: 'Azeite de oliva', quantidade: '1 colher', calorias: 45 },
          ],
          C: [
            { nome: 'Quinoa', quantidade: '80g', calorias: 110 },
            { nome: 'Lentilha', quantidade: '100g', calorias: 120 },
            { nome: 'Salmão grelhado', quantidade: '100g', calorias: 230 },
            { nome: 'Rúcula', quantidade: '40g', calorias: 10 },
            { nome: 'Pepino', quantidade: '50g', calorias: 15 },
          ]
        }
      },
      {
        nome: 'Lanche da tarde',
        horario: '16:00',
        opcoes: {
          A: [
            { nome: 'Pão integral', quantidade: '2 fatias', calorias: 160 },
            { nome: 'Queijo branco', quantidade: '30g', calorias: 90 },
            { nome: 'Chá verde', quantidade: '200ml', calorias: 0 },
          ],
          B: [
            { nome: 'Mix de frutas secas', quantidade: '30g', calorias: 150 },
            { nome: 'Chá de hibisco', quantidade: '200ml', calorias: 0 },
          ],
          C: [
            { nome: 'Iogurte grego', quantidade: '120g', calorias: 100 },
            { nome: 'Mel', quantidade: '1 colher', calorias: 60 },
            { nome: 'Canela', quantidade: '1 pitada', calorias: 5 },
          ]
        }
      },
      {
        nome: 'Jantar',
        horario: '19:30',
        opcoes: {
          A: [
            { nome: 'Salmão grelhado', quantidade: '120g', calorias: 280 },
            { nome: 'Batata doce', quantidade: '100g', calorias: 110 },
            { nome: 'Brócolis', quantidade: '80g', calorias: 35 },
            { nome: 'Azeite de oliva', quantidade: '1 colher', calorias: 45 },
          ],
          B: [
            { nome: 'Frango grelhado', quantidade: '130g', calorias: 220 },
            { nome: 'Arroz integral', quantidade: '80g', calorias: 95 },
            { nome: 'Feijão verde', quantidade: '60g', calorias: 40 },
            { nome: 'Tomate cereja', quantidade: '50g', calorias: 15 },
          ],
          C: [
            { nome: 'Omelete', quantidade: '2 ovos', calorias: 140 },
            { nome: 'Espinafre', quantidade: '50g', calorias: 20 },
            { nome: 'Queijo cottage', quantidade: '40g', calorias: 80 },
            { nome: 'Abacate', quantidade: '30g', calorias: 45 },
          ]
        }
      },
      {
        nome: 'Ceia',
        horario: '21:00',
        opcoes: {
          A: [
            { nome: 'Chá de camomila', quantidade: '200ml', calorias: 0 },
            { nome: '1/2 maçã', quantidade: '1/2 unidade', calorias: 40 },
          ],
          B: [
            { nome: 'Chá de erva-doce', quantidade: '200ml', calorias: 0 },
            { nome: '1/2 banana', quantidade: '1/2 unidade', calorias: 50 },
          ],
          C: [
            { nome: 'Chá de hortelã', quantidade: '200ml', calorias: 0 },
            { nome: '1/2 pera', quantidade: '1/2 unidade', calorias: 45 },
          ]
        }
      }
    ],
    observacoes: 'Beber 2L de água por dia. Evitar frituras, doces e refrigerantes. Fazer as refeições nos horários estabelecidos. Praticar atividade física 3x por semana. Escolher uma opção (A, B ou C) para cada refeição.'
  };

export const mockStudentDiet = {
  objetivo: 'Ganho de Massa Muscular',
  caloriasDiarias: 2800,
  proteinas: 180,
  carboidratos: 350,
  gorduras: 90,
  refeicoes: [
    {
      nome: 'Café da Manhã',
      horario: '07:00',
      calorias: 450,
      alimentos: [
        { nome: 'Aveia', quantidade: '50g', calorias: 180 },
        { nome: 'Banana', quantidade: '1 unidade', calorias: 90 },
        { nome: 'Leite Desnatado', quantidade: '200ml', calorias: 80 },
        { nome: 'Whey Protein', quantidade: '30g', calorias: 100 },
      ]
    },
    {
      nome: 'Lanche da Manhã',
      horario: '10:00',
      calorias: 200,
      alimentos: [
        { nome: 'Castanha do Pará', quantidade: '10 unidades', calorias: 120 },
        { nome: 'Maçã', quantidade: '1 unidade', calorias: 80 },
      ]
    },
    {
      nome: 'Almoço',
      horario: '12:30',
      calorias: 650,
      alimentos: [
        { nome: 'Frango Grelhado', quantidade: '150g', calorias: 250 },
        { nome: 'Arroz Integral', quantidade: '100g', calorias: 120 },
        { nome: 'Brócolis', quantidade: '100g', calorias: 35 },
        { nome: 'Azeite de Oliva', quantidade: '1 colher de sopa', calorias: 90 },
        { nome: 'Batata Doce', quantidade: '100g', calorias: 155 },
      ]
    },
    {
      nome: 'Lanche da Tarde',
      horario: '16:00',
      calorias: 300,
      alimentos: [
        { nome: 'Iogurte Grego', quantidade: '200g', calorias: 120 },
        { nome: 'Granola', quantidade: '30g', calorias: 120 },
        { nome: 'Mel', quantidade: '1 colher de sopa', calorias: 60 },
      ]
    },
    {
      nome: 'Jantar',
      horario: '19:30',
      calorias: 550,
      alimentos: [
        { nome: 'Salmão', quantidade: '120g', calorias: 200 },
        { nome: 'Quinoa', quantidade: '80g', calorias: 120 },
        { nome: 'Abobrinha', quantidade: '100g', calorias: 20 },
        { nome: 'Azeite de Oliva', quantidade: '1 colher de sopa', calorias: 90 },
        { nome: 'Abacate', quantidade: '50g', calorias: 120 },
      ]
    },
    {
      nome: 'Ceia',
      horario: '22:00',
      calorias: 250,
      alimentos: [
        { nome: 'Caseína', quantidade: '30g', calorias: 100 },
        { nome: 'Amêndoas', quantidade: '15 unidades', calorias: 100 },
        { nome: 'Leite Desnatado', quantidade: '150ml', calorias: 50 },
      ]
    }
  ],
  observacoes: [
    'Beber pelo menos 3 litros de água por dia',
    'Consumir frutas e verduras variadas',
    'Evitar alimentos processados',
    'Fazer as refeições nos horários indicados',
    'Suplementar com vitamina D se necessário'
  ],
  dicas: [
    'Mantenha a consistência na alimentação',
    'Varie os alimentos para obter todos os nutrientes',
    'Prepare as refeições com antecedência',
    'Mantenha um diário alimentar',
    'Consulte um nutricionista regularmente'
  ]
};
