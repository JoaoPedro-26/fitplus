import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './MontarDietaScreen.styles';

interface Alimento {
  nome: string;
  quantidade: string;
  calorias: string;
}

interface Refeicao {
  nome: string;
  horario: string;
  alimentos: Alimento[];
}

interface Dieta {
  refeicoes: Refeicao[];
  observacoes: string;
}

const MontarDietaScreen = ({ route, navigation }: any) => {
  const { aluno } = route.params;
  const [dieta, setDieta] = useState<Dieta>({
    refeicoes: [],
    observacoes: '',
  });
  const [showAddRefeicaoModal, setShowAddRefeicaoModal] = useState(false);
  const [showAddAlimentoModal, setShowAddAlimentoModal] = useState(false);
  const [selectedRefeicaoIndex, setSelectedRefeicaoIndex] = useState<number | null>(null);
  const [newRefeicao, setNewRefeicao] = useState({ nome: '', horario: '' });
  const [newAlimento, setNewAlimento] = useState({ nome: '', quantidade: '', calorias: '' });

  const handleAddRefeicao = () => {
    if (!newRefeicao.nome || !newRefeicao.horario) {
      Alert.alert('Erro', 'Preencha todos os campos da refeição');
      return;
    }

    setDieta(prev => ({
      ...prev,
      refeicoes: [...prev.refeicoes, { ...newRefeicao, alimentos: [] }]
    }));
    setNewRefeicao({ nome: '', horario: '' });
    setShowAddRefeicaoModal(false);
  };

  const handleAddAlimento = () => {
    if (!newAlimento.nome || !newAlimento.quantidade || !newAlimento.calorias) {
      Alert.alert('Erro', 'Preencha todos os campos do alimento');
      return;
    }

    if (selectedRefeicaoIndex === null) return;

    setDieta(prev => ({
      ...prev,
      refeicoes: prev.refeicoes.map((refeicao, index) => 
        index === selectedRefeicaoIndex 
          ? { ...refeicao, alimentos: [...refeicao.alimentos, newAlimento] }
          : refeicao
      )
    }));
    setNewAlimento({ nome: '', quantidade: '', calorias: '' });
    setShowAddAlimentoModal(false);
  };

  const handleRemoveRefeicao = (index: number) => {
    setDieta(prev => ({
      ...prev,
      refeicoes: prev.refeicoes.filter((_, i) => i !== index)
    }));
  };

  const handleRemoveAlimento = (refeicaoIndex: number, alimentoIndex: number) => {
    setDieta(prev => ({
      ...prev,
      refeicoes: prev.refeicoes.map((refeicao, index) => 
        index === refeicaoIndex 
          ? { ...refeicao, alimentos: refeicao.alimentos.filter((_, i) => i !== alimentoIndex) }
          : refeicao
      )
    }));
  };

  const handleSalvarDieta = () => {
    if (dieta.refeicoes.length === 0) {
      Alert.alert('Erro', 'Adicione pelo menos uma refeição');
      return;
    }

    Alert.alert(
      'Sucesso',
      'Dieta salva com sucesso!',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]
    );
  };

  const renderRefeicaoModal = () => (
    <Modal
      visible={showAddRefeicaoModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowAddRefeicaoModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Adicionar Refeição</Text>
            <TouchableOpacity onPress={() => setShowAddRefeicaoModal(false)}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          
          <TextInput
            style={styles.modalInput}
            placeholder="Nome da refeição (ex: Café da manhã)"
            value={newRefeicao.nome}
            onChangeText={(text) => setNewRefeicao(prev => ({ ...prev, nome: text }))}
          />
          
          <TextInput
            style={styles.modalInput}
            placeholder="Horário (ex: 07:00)"
            value={newRefeicao.horario}
            onChangeText={(text) => setNewRefeicao(prev => ({ ...prev, horario: text }))}
          />
          
          <TouchableOpacity style={styles.modalButton} onPress={handleAddRefeicao}>
            <Text style={styles.modalButtonText}>Adicionar Refeição</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const renderAlimentoModal = () => (
    <Modal
      visible={showAddAlimentoModal}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowAddAlimentoModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Adicionar Alimento</Text>
            <TouchableOpacity onPress={() => setShowAddAlimentoModal(false)}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          
          <TextInput
            style={styles.modalInput}
            placeholder="Nome do alimento"
            value={newAlimento.nome}
            onChangeText={(text) => setNewAlimento(prev => ({ ...prev, nome: text }))}
          />
          
          <TextInput
            style={styles.modalInput}
            placeholder="Quantidade (ex: 100g)"
            value={newAlimento.quantidade}
            onChangeText={(text) => setNewAlimento(prev => ({ ...prev, quantidade: text }))}
          />
          
          <TextInput
            style={styles.modalInput}
            placeholder="Calorias"
            keyboardType="numeric"
            value={newAlimento.calorias}
            onChangeText={(text) => setNewAlimento(prev => ({ ...prev, calorias: text }))}
          />
          
          <TouchableOpacity style={styles.modalButton} onPress={handleAddAlimento}>
            <Text style={styles.modalButtonText}>Adicionar Alimento</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Montar Dieta</Text>
        <TouchableOpacity onPress={handleSalvarDieta} style={styles.saveHeaderButton}>
          <Ionicons name="checkmark" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Aluno Info */}
        <View style={styles.alunoInfo}>
          <Ionicons name="person" size={40} color="#007AFF" />
          <View style={styles.alunoDetails}>
            <Text style={styles.alunoNome}>{aluno.nome}</Text>
            <Text style={styles.alunoCpf}>{aluno.cpf}</Text>
          </View>
        </View>

        {/* Refeições Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Refeições</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => setShowAddRefeicaoModal(true)}>
              <Ionicons name="add" size={20} color="#007AFF" />
              <Text style={styles.addButtonText}>Adicionar</Text>
            </TouchableOpacity>
          </View>

          {dieta.refeicoes.map((refeicao, refeicaoIndex) => (
            <View key={refeicaoIndex} style={styles.refeicaoCard}>
              <View style={styles.refeicaoHeader}>
                <View style={styles.refeicaoInfo}>
                  <Text style={styles.refeicaoNome}>{refeicao.nome}</Text>
                  <Text style={styles.refeicaoHorario}>{refeicao.horario}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => handleRemoveRefeicao(refeicaoIndex)}
                >
                  <Ionicons name="trash" size={20} color="#FF3B30" />
                </TouchableOpacity>
              </View>

              <View style={styles.alimentosSection}>
                <View style={styles.alimentosHeader}>
                  <Text style={styles.alimentosTitle}>Alimentos</Text>
                  <TouchableOpacity 
                    style={styles.addAlimentoButton}
                    onPress={() => {
                      setSelectedRefeicaoIndex(refeicaoIndex);
                      setShowAddAlimentoModal(true);
                    }}
                  >
                    <Ionicons name="add-circle" size={18} color="#007AFF" />
                    <Text style={styles.addAlimentoText}>Adicionar</Text>
                  </TouchableOpacity>
                </View>

                {refeicao.alimentos.map((alimento, alimentoIndex) => (
                  <View key={alimentoIndex} style={styles.alimentoItem}>
                    <View style={styles.alimentoInfo}>
                      <Text style={styles.alimentoNome}>{alimento.nome}</Text>
                      <Text style={styles.alimentoQuantidade}>{alimento.quantidade}</Text>
                      <Text style={styles.alimentoCalorias}>{alimento.calorias} kcal</Text>
                    </View>
                    <TouchableOpacity 
                      style={styles.removeAlimentoButton}
                      onPress={() => handleRemoveAlimento(refeicaoIndex, alimentoIndex)}
                    >
                      <Ionicons name="close-circle" size={20} color="#FF3B30" />
                    </TouchableOpacity>
                  </View>
                ))}

                {refeicao.alimentos.length === 0 && (
                  <Text style={styles.emptyText}>Nenhum alimento adicionado</Text>
                )}
              </View>
            </View>
          ))}

          {dieta.refeicoes.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="restaurant" size={48} color="#ccc" />
              <Text style={styles.emptyStateText}>Nenhuma refeição adicionada</Text>
              <Text style={styles.emptyStateSubtext}>Toque em "Adicionar" para começar</Text>
            </View>
          )}
        </View>

        {/* Observações Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Observações</Text>
          <TextInput
            style={styles.observacoesInput}
            value={dieta.observacoes}
            onChangeText={(text) => setDieta(prev => ({ ...prev, observacoes: text }))}
            placeholder="Adicione observações sobre a dieta..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {renderRefeicaoModal()}
      {renderAlimentoModal()}
    </SafeAreaView>
  );
};

export default MontarDietaScreen; 