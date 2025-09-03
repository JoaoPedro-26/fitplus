import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { styles } from './DietasAlunoScreen.styles';

// Mock data para a dieta do aluno
const dietaAluno = {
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

const DietasAlunoScreen = () => {
  const navigation = useNavigation();
  const [selectedRefeicao, setSelectedRefeicao] = useState<number | null>(null);

  const calcularCaloriasRefeicao = (alimentos: { calorias: number }[]) => {
    return alimentos.reduce((total, alimento) => total + alimento.calorias, 0);
  };

  const toggleRefeicao = (index: number) => {
    setSelectedRefeicao(selectedRefeicao === index ? null : index);
  };

  const renderInfoCard = (title: string, value: string, icon: string, color: string) => (
    <View style={[styles.infoCard, { borderLeftColor: color }]}>
      <View style={styles.infoHeader}>
        <Ionicons name={icon as any} size={20} color={color} />
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      <Text style={[styles.infoValue, { color }]}>{value}</Text>
    </View>
  );

  const renderRefeicaoCard = (refeicao: any, index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.refeicaoCard}
      onPress={() => toggleRefeicao(index)}
    >
      <View style={styles.refeicaoHeader}>
        <View style={styles.refeicaoInfo}>
          <Text style={styles.refeicaoNome}>{refeicao.nome}</Text>
          <Text style={styles.refeicaoHorario}>{refeicao.horario}</Text>
        </View>
        <View style={styles.refeicaoStats}>
          <Text style={styles.refeicaoCalorias}>{refeicao.calorias} cal</Text>
          <Ionicons
            name={selectedRefeicao === index ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#007AFF"
          />
        </View>
      </View>

      {selectedRefeicao === index && (
        <View style={styles.alimentosContainer}>
          {refeicao.alimentos.map((alimento: any, alimentoIndex: number) => (
            <View key={alimentoIndex} style={styles.alimentoItem}>
              <View style={styles.alimentoInfo}>
                <Text style={styles.alimentoNome}>{alimento.nome}</Text>
                <Text style={styles.alimentoQuantidade}>{alimento.quantidade}</Text>
              </View>
              <Text style={styles.alimentoCalorias}>{alimento.calorias} cal</Text>
            </View>
          ))}
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minha Dieta</Text>
        <View style={styles.headerRight}>
          <Ionicons name="nutrition" size={24} color="#fff" />
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

        {/* Informações Gerais */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações Gerais</Text>
          <View style={styles.infoGrid}>
            {renderInfoCard('Objetivo', dietaAluno.objetivo, 'flag', '#007AFF')}
            {renderInfoCard('Calorias/Dia', `${dietaAluno.caloriasDiarias} cal`, 'flame', '#FF6B35')}
            {renderInfoCard('Proteínas', `${dietaAluno.proteinas}g`, 'fitness', '#4CAF50')}
            {renderInfoCard('Carboidratos', `${dietaAluno.carboidratos}g`, 'nutrition', '#FF9800')}
            {renderInfoCard('Gorduras', `${dietaAluno.gorduras}g`, 'leaf', '#9C27B0')}
          </View>
        </View>

        {/* Refeições */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Refeições do Dia</Text>
          {dietaAluno.refeicoes.map((refeicao, index) => renderRefeicaoCard(refeicao, index))}
        </View>

        {/* Observações Importantes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Observações Importantes</Text>
          <View style={styles.observacoesContainer}>
            {dietaAluno.observacoes.map((observacao, index) => (
              <View key={index} style={styles.observacaoItem}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.observacaoText}>{observacao}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Dicas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dicas Importantes</Text>
          <View style={styles.dicasContainer}>
            {dietaAluno.dicas.map((dica, index) => (
              <View key={index} style={styles.dicaItem}>
                <Ionicons name="bulb" size={16} color="#FF9800" />
                <Text style={styles.dicaText}>{dica}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DietasAlunoScreen;
