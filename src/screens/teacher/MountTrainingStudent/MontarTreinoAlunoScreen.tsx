import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  Modal,
  Pressable,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockTrainingExercises, type MockStudent } from '../../../mocks';
import { styles } from './MontarTreinoAlunoScreen.styles';

interface MontarTreinoAlunoRouteParams {
  aluno: MockStudent;
}

// Interface para exercício
interface Exercicio {
  id: string;
  nome: string;
  grupoMuscular: string;
  descricao: string;
  imagem?: string;
}

// Adiciona tipo para o exercício selecionado
interface ExercicioSelecionado extends Exercicio {
  series: number;
  repeticoes: number;
  tipo: 'normal' | 'progressao' | 'dropset' | 'picoContracao';
  dicaExecucao?: string;
}

// Dados mockados de exercícios — ver src/mocks/exercises.mock.ts
const exerciciosMock = mockTrainingExercises;

const MAX_TREINOS = 5;
const LABELS_TREINOS = ['A', 'B', 'C', 'D', 'E'];

interface Treino {
  nome: string;
  exercicios: ExercicioSelecionado[];
  observacoes: string;
  dicas: string[];
}

const GRUPOS_MUSCULARES = [
  'Peito',
  'Tríceps',
  'Costas',
  'Bíceps',
  'Pernas',
  'Ombros',
];

const MontarTreinoAlunoScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<Record<string, MontarTreinoAlunoRouteParams>, string>>();
  const aluno = route.params?.aluno;

  const [treinoNome, setTreinoNome] = useState('');
  const [exerciciosSelecionados, setExerciciosSelecionados] = useState<ExercicioSelecionado[]>([]);
  const [observacoes, setObservacoes] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [exercicioEmConfiguracao, setExercicioEmConfiguracao] = useState<Exercicio | null>(null);
  const [series, setSeries] = useState('3');
  const [repeticoes, setRepeticoes] = useState('10');
  const [tipo, setTipo] = useState<'normal' | 'progressao' | 'dropset' | 'picoContracao'>('normal');
  const [dicaExecucao, setDicaExecucao] = useState('');
  const [novaDica, setNovaDica] = useState('');
  const [treinos, setTreinos] = useState<Treino[]>([
    { nome: 'Treino A', exercicios: [], observacoes: '', dicas: [] },
  ]);
  const [treinoAtivo, setTreinoAtivo] = useState(0);
  const [gruposSelecionados, setGruposSelecionados] = useState<string[]>([]);

  const insets = useSafeAreaInsets();

  const abrirModalAdicionar = (exercicio: Exercicio) => {
    setExercicioEmConfiguracao(exercicio);
    setSeries('3');
    setRepeticoes('10');
    setTipo('normal');
    setDicaExecucao('');
    setModalVisible(true);
  };

  const confirmarAdicionarExercicio = () => {
    if (!exercicioEmConfiguracao) return;
    setTreinos(prev => prev.map(t => t.nome === treinos[treinoAtivo].nome ? {
      ...t,
      exercicios: [
        ...t.exercicios,
        {
          ...exercicioEmConfiguracao,
          series: Number(series),
          repeticoes: Number(repeticoes),
          tipo,
          dicaExecucao: dicaExecucao.trim(),
        },
      ],
    } : t));
    setModalVisible(false);
    setExercicioEmConfiguracao(null);
  };

  const handleRemoverExercicio = (exercicioId: string) => {
    setExerciciosSelecionados(exerciciosSelecionados.filter(e => e.id !== exercicioId));
  };

  const handleSalvarTreino = () => {
    if (!treinos[treinoAtivo].nome.trim()) {
      Alert.alert('Erro', 'Por favor, insira um nome para o treino.');
      return;
    }

    if (treinos[treinoAtivo].exercicios.length === 0) {
      Alert.alert('Erro', 'Por favor, adicione pelo menos um exercício ao treino.');
      return;
    }

    // Aqui você implementaria a lógica para salvar o treino
    Alert.alert(
      'Sucesso',
      `Treino "${treinos[treinoAtivo].nome}" criado com sucesso para ${aluno?.nome}!`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const handleAdicionarTreino = () => {
    if (treinos.length < MAX_TREINOS) {
      setTreinos([...treinos, { nome: `Treino ${LABELS_TREINOS[treinos.length]}`, exercicios: [], observacoes: '', dicas: [] }]);
      setTreinoAtivo(treinos.length);
    }
  };

  const handleChangeTreino = (idx: number) => {
    setTreinoAtivo(idx);
  };

  const handleAdicionarExercicioNoTreino = (exercicio: ExercicioSelecionado) => {
    setTreinos(prev => prev.map((t, idx) => idx === treinoAtivo ? { ...t, exercicios: [...t.exercicios, exercicio] } : t));
  };
  const handleRemoverExercicioNoTreino = (exercicioId: string) => {
    setTreinos(prev => prev.map((t, idx) => idx === treinoAtivo ? { ...t, exercicios: t.exercicios.filter(e => e.id !== exercicioId) } : t));
  };
  const handleSetObservacoes = (obs: string) => {
    setTreinos(prev => prev.map((t, idx) => idx === treinoAtivo ? { ...t, observacoes: obs } : t));
  };

  const handleAdicionarDica = () => {
    if (novaDica.trim()) {
      setTreinos(prev => prev.map((t, idx) => idx === treinoAtivo ? { ...t, dicas: [...t.dicas, novaDica.trim()] } : t));
      setNovaDica('');
    }
  };

  const handleRemoverDica = (index: number) => {
    setTreinos(prev => prev.map((t, idx) => idx === treinoAtivo ? { ...t, dicas: t.dicas.filter((_, i) => i !== index) } : t));
  };

  const toggleGrupoMuscular = (grupo: string) => {
    setGruposSelecionados(prev =>
      prev.includes(grupo)
        ? prev.filter(g => g !== grupo)
        : [...prev, grupo]
    );
  };

  // Filtrar exercícios conforme grupos selecionados
  const exerciciosFiltrados = gruposSelecionados.length === 0
    ? exerciciosMock
    : exerciciosMock.filter(e => gruposSelecionados.includes(e.grupoMuscular));

  const getObjetivoText = (objetivo: string) => {
    switch (objetivo) {
      case 'hipertrofia':
        return 'Hipertrofia';
      case 'emagrecimento':
        return 'Emagrecimento';
      case 'força':
        return 'Força';
      case 'resistência':
        return 'Resistência';
      case 'saúde':
        return 'Saúde';
      default:
        return objetivo;
    }
  };

  const getObjetivoColor = (objetivo: string) => {
    switch (objetivo) {
      case 'hipertrofia':
        return '#FF6B6B';
      case 'emagrecimento':
        return '#4ECDC4';
      case 'força':
        return '#45B7D1';
      case 'resistência':
        return '#96CEB4';
      case 'saúde':
        return '#FFEAA7';
      default:
        return '#007AFF';
    }
  };

  if (!aluno) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Aluno não encontrado</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Montar Treino</Text>
        <Ionicons name="fitness" size={32} color="white" style={styles.headerIcon} />
      </View>

      <ScrollView style={styles.scrollView}>
        {/* Barra de seleção de treinos */}
        <View style={styles.treinoTabs}>
          {treinos.map((treino, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.treinoTab, treinoAtivo === idx && styles.treinoTabAtivo]}
              onPress={() => handleChangeTreino(idx)}
            >
              <Text style={[styles.treinoTabText, treinoAtivo === idx && styles.treinoTabTextAtivo]}>{LABELS_TREINOS[idx]}</Text>
            </TouchableOpacity>
          ))}
          {treinos.length < MAX_TREINOS && (
            <TouchableOpacity style={styles.treinoTabAdd} onPress={handleAdicionarTreino}>
              <Ionicons name="add" size={20} color="#007AFF" />
            </TouchableOpacity>
          )}
        </View>
        {/* Filtro de grupos musculares */}
        <View style={styles.gruposContainer}>
          {GRUPOS_MUSCULARES.map(grupo => (
            <TouchableOpacity
              key={grupo}
              style={[styles.grupoButton, gruposSelecionados.includes(grupo) && styles.grupoButtonAtivo]}
              onPress={() => toggleGrupoMuscular(grupo)}
            >
              <Text style={[styles.grupoButtonText, gruposSelecionados.includes(grupo) && styles.grupoButtonTextAtivo]}>{grupo}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Informações do Aluno */}
        <View style={styles.alunoSection}>
          <Text style={styles.sectionTitle}>Informações do Aluno</Text>
          <View style={styles.alunoCard}>
            <View style={styles.alunoHeader}>
              <Text style={styles.alunoNome}>{aluno.nome}</Text>
              <View style={styles.objetivoTag}>
                <Text style={[styles.objetivoText, { color: getObjetivoColor(aluno.objetivo) }]}>
                  {getObjetivoText(aluno.objetivo)}
                </Text>
              </View>
            </View>
            <View style={styles.alunoInfo}>
              <Text style={styles.alunoInfoText}>Idade: {aluno.idade} anos</Text>
              <Text style={styles.alunoInfoText}>Altura: {aluno.altura}cm</Text>
              <Text style={styles.alunoInfoText}>Peso: {aluno.peso}kg</Text>
              <Text style={styles.alunoInfoText}>Nível: {aluno.nivel}</Text>
              {aluno.condicaoEspecial && (
                <Text style={styles.condicaoText}>Condição: {aluno.condicaoEspecial}</Text>
              )}
            </View>
          </View>
        </View>

        {/* Nome do Treino */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nome do Treino</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Treino A - Peito e Tríceps"
            value={treinos[treinoAtivo].nome}
            onChangeText={nome => setTreinos(prev => prev.map((t, idx) => idx === treinoAtivo ? { ...t, nome } : t))}
          />
        </View>

        {/* Exercícios Selecionados */}
        {treinos[treinoAtivo].exercicios.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Exercícios Selecionados ({treinos[treinoAtivo].exercicios.length})</Text>
            {treinos[treinoAtivo].exercicios.map((exercicio, index) => (
              <View key={exercicio.id} style={styles.exercicioSelecionado}>
                <View style={styles.exercicioInfo}>
                  <Text style={styles.exercicioNome}>{exercicio.nome}</Text>
                  <Text style={styles.exercicioGrupo}>{exercicio.grupoMuscular}</Text>
                  <Text style={styles.exercicioDetalhe}>Séries: {exercicio.series} | Repetições: {exercicio.repeticoes} | {exercicio.tipo === 'normal' ? 'Normal' : exercicio.tipo === 'progressao' ? 'Progressão de Carga' : exercicio.tipo === 'dropset' ? 'Drop Set' : 'Pico de Contração'}</Text>
                  {exercicio.dicaExecucao ? (
                    <Text style={styles.exercicioDica}>Dica: {exercicio.dicaExecucao}</Text>
                  ) : null}
                </View>
                <TouchableOpacity
                  style={styles.removerButton}
                  onPress={() => handleRemoverExercicioNoTreino(exercicio.id)}
                >
                  <Ionicons name="close-circle" size={24} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Lista de Exercícios */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Adicionar Exercícios</Text>
          {exerciciosFiltrados.map((exercicio) => (
            <TouchableOpacity
              key={exercicio.id}
              style={styles.exercicioCard}
              onPress={() => abrirModalAdicionar(exercicio)}
              disabled={treinos[treinoAtivo].exercicios.find(e => e.id === exercicio.id) !== undefined}
            >
              <View style={styles.exercicioInfo}>
                <Text style={styles.exercicioNome}>{exercicio.nome}</Text>
                <Text style={styles.exercicioGrupo}>{exercicio.grupoMuscular}</Text>
                <Text style={styles.exercicioDescricao}>{exercicio.descricao}</Text>
              </View>
              {treinos[treinoAtivo].exercicios.find(e => e.id === exercicio.id) ? (
                <Ionicons name="checkmark-circle" size={24} color="#34C759" />
              ) : (
                <Ionicons name="add-circle-outline" size={24} color="#007AFF" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Observações */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Observações</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Observações sobre o treino..."
            value={treinos[treinoAtivo].observacoes}
            onChangeText={handleSetObservacoes}
            multiline
            numberOfLines={4}
          />
        </View>
      </ScrollView>
      {/* Modal para configurar exercício */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Configurar Exercício</Text>
            <Text style={styles.modalLabel}>Séries</Text>
            <TextInput
              style={styles.modalInput}
              keyboardType="numeric"
              value={series}
              onChangeText={setSeries}
            />
            <Text style={styles.modalLabel}>Repetições</Text>
            <TextInput
              style={styles.modalInput}
              keyboardType="numeric"
              value={repeticoes}
              onChangeText={setRepeticoes}
            />
            <Text style={styles.modalLabel}>Tipo</Text>
            <View style={styles.tipoRow}>
              <Pressable
                style={[styles.tipoButton, tipo === 'normal' && styles.tipoButtonSelected]}
                onPress={() => setTipo('normal')}
              >
                <Text style={[styles.tipoButtonText, tipo === 'normal' && styles.tipoButtonTextSelected]}>Normal</Text>
              </Pressable>
              <Pressable
                style={[styles.tipoButton, tipo === 'progressao' && styles.tipoButtonSelected]}
                onPress={() => setTipo('progressao')}
              >
                <Text style={[styles.tipoButtonText, tipo === 'progressao' && styles.tipoButtonTextSelected]}>Progressão de Carga</Text>
              </Pressable>
            </View>
            <View style={styles.tipoRowCenter}>
              <Pressable
                style={[styles.tipoButton, tipo === 'dropset' && styles.tipoButtonSelected]}
                onPress={() => setTipo('dropset')}
              >
                <Text style={[styles.tipoButtonText, tipo === 'dropset' && styles.tipoButtonTextSelected]}>Drop Set</Text>
              </Pressable>
              <Pressable
                style={[styles.tipoButton, tipo === 'picoContracao' && styles.tipoButtonSelected]}
                onPress={() => setTipo('picoContracao')}
              >
                <Text style={[styles.tipoButtonText, tipo === 'picoContracao' && styles.tipoButtonTextSelected]}>Pico de Contração</Text>
              </Pressable>
            </View>
            <Text style={styles.modalLabel}>Dica de Execução</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ex: Mantenha a postura reta"
              value={dicaExecucao}
              onChangeText={setDicaExecucao}
              maxLength={100}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setModalVisible(false)}>
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirm} onPress={confirmarAdicionarExercicio}>
                <Text style={styles.modalConfirmText}>Adicionar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      {/* Botão Salvar Treino */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}> 
        <TouchableOpacity style={styles.salvarButton} onPress={handleSalvarTreino}>
          <Ionicons name="save" size={20} color="white" />
          <Text style={styles.salvarButtonText}>Salvar Treino</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MontarTreinoAlunoScreen; 