import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  ScrollView,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Exercise, MuscleGroup } from '../types';

const muscleCombinations = [
  'Peito e Costas',
  'Peito e Bíceps',
  'Peito e Tríceps',
  'Perna e Ombro',
  'Costas e Bíceps',
  'Costas e Tríceps',
  'Pernas',
  'Ombro e Trapézio',
];

const exerciseList = [
  'Supino Reto',
  'Supino Inclinado',
  'Flexão de Braço',
  'Puxada na Frente',
  'Remada Curvada',
  'Agachamento',
  'Leg Press',
  'Rosca Direta',
  'Extensão de Tríceps',
  'Desenvolvimento de Ombro',
];

const ExercisesScreen = () => {
  const [cpf, setCpf] = useState('');
  const [treinosSemana, setTreinosSemana] = useState('');
  const [treinos, setTreinos] = useState([
    {
      nome: '',
      combinacao: '',
      exercicios: [
        { nome: '', repeticoes: '', tipo: 'normal' },
      ],
    },
  ]);

  const handleAddTreino = () => {
    setTreinos([...treinos, {
      nome: '',
      combinacao: '',
      exercicios: [
        { nome: '', repeticoes: '', tipo: 'normal' },
      ],
    }]);
  };

  const handleTreinoChange = (index: number, field: 'nome' | 'combinacao', value: string) => {
    const novosTreinos = [...treinos];
    novosTreinos[index][field] = value;
    setTreinos(novosTreinos);
  };

  const handleExercicioChange = (
    treinoIdx: number,
    exIdx: number,
    field: 'nome' | 'repeticoes' | 'tipo',
    value: string
  ) => {
    const novosTreinos = [...treinos];
    novosTreinos[treinoIdx].exercicios[exIdx][field] = value;
    setTreinos(novosTreinos);
  };

  const handleAddExercicio = (treinoIdx: number) => {
    const novosTreinos = [...treinos];
    novosTreinos[treinoIdx].exercicios.push({ nome: '', repeticoes: '', tipo: 'normal' });
    setTreinos(novosTreinos);
  };

  const handleSalvar = () => {
    // Aqui você pode salvar o treino (mock)
    alert('Treino cadastrado com sucesso!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>Montar Treino para Aluno</Text>
        <TextInput
          style={styles.input}
          placeholder="CPF do aluno"
          keyboardType="numeric"
          value={cpf}
          onChangeText={setCpf}
          maxLength={14}
        />
        <TextInput
          style={styles.input}
          placeholder="Treinos por semana"
          keyboardType="numeric"
          value={treinosSemana}
          onChangeText={setTreinosSemana}
        />
        {treinos.map((treino, tIdx) => (
          <View key={tIdx} style={styles.treinoCard}>
            <Text style={styles.treinoTitle}>Treino {tIdx + 1}</Text>
            <TextInput
              style={styles.input}
              placeholder="Nome do treino (ex: Treino A)"
              value={treino.nome}
              onChangeText={v => handleTreinoChange(tIdx, 'nome', v)}
            />
            <Text style={styles.label}>Combinação de músculos</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
              {muscleCombinations.map((comb, cIdx) => (
                <TouchableOpacity
                  key={cIdx}
                  style={[styles.combinacaoBtn, treino.combinacao === comb && styles.combinacaoBtnActive]}
                  onPress={() => handleTreinoChange(tIdx, 'combinacao', comb)}
                >
                  <Text style={treino.combinacao === comb ? styles.combinacaoTextActive : styles.combinacaoText}>{comb}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.label}>Exercícios</Text>
            {treino.exercicios.map((ex, eIdx) => (
              <View key={eIdx} style={styles.exercicioRow}>
                <TextInput
                  style={[styles.input, { flex: 2, marginRight: 8 }]}
                  placeholder="Exercício"
                  value={ex.nome}
                  onChangeText={v => handleExercicioChange(tIdx, eIdx, 'nome', v)}
                />
                <TextInput
                  style={[styles.input, { flex: 1, marginRight: 8 }]}
                  placeholder="Repetições"
                  keyboardType="numeric"
                  value={ex.repeticoes}
                  onChangeText={v => handleExercicioChange(tIdx, eIdx, 'repeticoes', v)}
                />
                <TouchableOpacity
                  style={[styles.tipoBtn, ex.tipo === 'progressao' && styles.tipoBtnActive]}
                  onPress={() => handleExercicioChange(tIdx, eIdx, 'tipo', ex.tipo === 'progressao' ? 'normal' : 'progressao')}
                >
                  <Text style={ex.tipo === 'progressao' ? styles.tipoTextActive : styles.tipoText}>Progressão</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.tipoBtn, ex.tipo === 'dropset' && styles.tipoBtnActive]}
                  onPress={() => handleExercicioChange(tIdx, eIdx, 'tipo', ex.tipo === 'dropset' ? 'normal' : 'dropset')}
                >
                  <Text style={ex.tipo === 'dropset' ? styles.tipoTextActive : styles.tipoText}>Drop Set</Text>
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.addExBtn} onPress={() => handleAddExercicio(tIdx)}>
              <Ionicons name="add" size={18} color="#007AFF" />
              <Text style={styles.addExBtnText}>Adicionar Exercício</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addTreinoBtn} onPress={handleAddTreino}>
          <Ionicons name="add-circle" size={22} color="#34C759" />
          <Text style={styles.addTreinoBtnText}>Adicionar Treino</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSalvar}>
          <Ionicons name="checkmark" size={22} color="white" />
          <Text style={styles.saveBtnText}>Salvar Treino</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#007AFF', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: 'white', borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 10, borderWidth: 1, borderColor: '#E5E5E5' },
  label: { fontSize: 14, color: '#333', marginBottom: 6, marginTop: 8 },
  treinoCard: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 18, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 3.84, elevation: 3 },
  treinoTitle: { fontSize: 18, fontWeight: 'bold', color: '#007AFF', marginBottom: 10 },
  combinacaoBtn: { backgroundColor: '#E5E5E5', borderRadius: 20, paddingVertical: 6, paddingHorizontal: 16, marginRight: 8 },
  combinacaoBtnActive: { backgroundColor: '#007AFF' },
  combinacaoText: { color: '#333', fontSize: 14 },
  combinacaoTextActive: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  exercicioRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  tipoBtn: { backgroundColor: '#E5E5E5', borderRadius: 10, paddingVertical: 6, paddingHorizontal: 10, marginRight: 6 },
  tipoBtnActive: { backgroundColor: '#007AFF' },
  tipoText: { color: '#333', fontSize: 12 },
  tipoTextActive: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  addExBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 6, marginBottom: 10 },
  addExBtnText: { color: '#007AFF', fontWeight: 'bold', marginLeft: 4 },
  addTreinoBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  addTreinoBtnText: { color: '#34C759', fontWeight: 'bold', marginLeft: 6, fontSize: 16 },
  saveBtn: { backgroundColor: '#007AFF', borderRadius: 12, padding: 16, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  saveBtnText: { color: 'white', fontWeight: 'bold', fontSize: 18, marginLeft: 8 },
});

export default ExercisesScreen; 