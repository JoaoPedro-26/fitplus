import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  saveHeaderButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  alunoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  alunoDetails: {
    marginLeft: 16,
  },
  alunoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  alunoCpf: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  refeicaoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  refeicaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  refeicaoInfo: {
    flex: 1,
  },
  refeicaoNome: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  refeicaoHorario: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 2,
  },
  removeButton: {
    padding: 4,
  },
  alimentosSection: {
    marginTop: 12,
  },
  alimentosHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  alimentosTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  addAlimentoButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addAlimentoText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  alimentoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  alimentoInfo: {
    flex: 1,
  },
  alimentoNome: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  alimentoQuantidade: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  alimentoCalorias: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
    marginTop: 2,
  },
  removeAlimentoButton: {
    padding: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    padding: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  observacoesInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#333',
    textAlignVertical: 'top',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  modalButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default MontarDietaScreen; 