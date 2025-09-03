import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useUserRole } from '../../context/UserRoleContext';

// Dados mockados para demonstração
const mockAlunos = [
  { id: '1', nome: 'João Silva', cpf: '123.456.789-00', dieta: null },
  { id: '2', nome: 'Maria Santos', cpf: '987.654.321-00', dieta: {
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
  }},
  { id: '3', nome: 'Pedro Costa', cpf: '111.222.333-44', dieta: null },
  { id: '4', nome: 'Ana Oliveira', cpf: '555.666.777-88', dieta: null },
];

const DietasScreen = ({ navigation }: any) => {
  const { role } = useUserRole();
  const [searchText, setSearchText] = useState('');
  const [filteredAlunos, setFilteredAlunos] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedAluno, setSelectedAluno] = useState<any>(null);
  const [showDietaModal, setShowDietaModal] = useState(false);

  const handleBuscar = () => {
    if (searchText.trim()) {
      const filtered = mockAlunos.filter(
        aluno =>
          aluno.nome.toLowerCase().includes(searchText.toLowerCase()) ||
          aluno.cpf.replace(/\D/g, '').includes(searchText.replace(/\D/g, ''))
      );
      setFilteredAlunos(filtered);
    } else {
      setFilteredAlunos(mockAlunos);
    }
    setHasSearched(true);
  };

  const handleAlunoPress = (aluno: any) => {
    setSelectedAluno(aluno);
    if (aluno.dieta) {
      setShowDietaModal(true);
    } else {
      Alert.alert(
        'Nova Dieta',
        `Deseja criar uma dieta para ${aluno.nome}?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { 
            text: 'Criar', 
            onPress: () => navigation.navigate('MontarDieta', { aluno }) 
          },
        ]
      );
    }
  };

  const handleMontarDieta = (aluno: any) => {
    setShowDietaModal(false);
    navigation.navigate('MontarDieta', { aluno });
  };

  const renderAlunoItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.alunoItem}
      onPress={() => handleAlunoPress(item)}
    >
      <View style={styles.alunoInfo}>
        <Text style={styles.alunoNome}>{item.nome}</Text>
        <Text style={styles.alunoCpf}>{item.cpf}</Text>
      </View>
      <View style={styles.alunoActions}>
        {item.dieta ? (
          <View style={styles.dietaStatus}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.dietaStatusText}>Dieta criada</Text>
          </View>
        ) : (
          <View style={styles.dietaStatus}>
            <Ionicons name="add-circle-outline" size={20} color="#007AFF" />
            <Text style={styles.dietaStatusText}>Criar dieta</Text>
          </View>
        )}
        <Ionicons name="chevron-forward" size={20} color="#666" />
      </View>
    </TouchableOpacity>
  );

  const renderDietaModal = () => (
    <Modal
      visible={showDietaModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setShowDietaModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Dieta de {selectedAluno?.nome}</Text>
            <TouchableOpacity
              onPress={() => setShowDietaModal(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            style={styles.modalBody}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={{ paddingBottom: 16 }}
          >
            {selectedAluno?.dieta?.refeicoes.map((refeicao: any, index: number) => (
              <View key={index} style={styles.refeicaoContainer}>
                <View style={styles.refeicaoHeader}>
                  <Text style={styles.refeicaoNome}>{refeicao.nome}</Text>
                  <Text style={styles.refeicaoHorario}>{refeicao.horario}</Text>
                </View>
                
                {/* Opção A */}
                <View style={styles.opcaoContainer}>
                  <View style={styles.opcaoHeader}>
                    <Text style={styles.opcaoLabel}>Opção A</Text>
                  </View>
                  {refeicao.opcoes.A.map((alimento: any, alimentoIndex: number) => (
                    <View key={alimentoIndex} style={styles.alimentoItem}>
                      <Text style={styles.alimentoNome}>{alimento.nome}</Text>
                      <Text style={styles.alimentoQuantidade}>{alimento.quantidade}</Text>
                      <Text style={styles.alimentoCalorias}>{alimento.calorias} kcal</Text>
                    </View>
                  ))}
                </View>

                {/* Opção B */}
                <View style={styles.opcaoContainer}>
                  <View style={styles.opcaoHeader}>
                    <Text style={styles.opcaoLabel}>Opção B</Text>
                  </View>
                  {refeicao.opcoes.B.map((alimento: any, alimentoIndex: number) => (
                    <View key={alimentoIndex} style={styles.alimentoItem}>
                      <Text style={styles.alimentoNome}>{alimento.nome}</Text>
                      <Text style={styles.alimentoQuantidade}>{alimento.quantidade}</Text>
                      <Text style={styles.alimentoCalorias}>{alimento.calorias} kcal</Text>
                    </View>
                  ))}
                </View>

                {/* Opção C */}
                <View style={styles.opcaoContainer}>
                  <View style={styles.opcaoHeader}>
                    <Text style={styles.opcaoLabel}>Opção C</Text>
                  </View>
                  {refeicao.opcoes.C.map((alimento: any, alimentoIndex: number) => (
                    <View key={alimentoIndex} style={styles.alimentoItem}>
                      <Text style={styles.alimentoNome}>{alimento.nome}</Text>
                      <Text style={styles.alimentoQuantidade}>{alimento.quantidade}</Text>
                      <Text style={styles.alimentoCalorias}>{alimento.calorias} kcal</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
            
            {selectedAluno?.dieta?.observacoes && (
              <View style={styles.observacoesContainer}>
                <Text style={styles.observacoesTitle}>Observações:</Text>
                <Text style={styles.observacoesText}>{selectedAluno.dieta.observacoes}</Text>
              </View>
            )}
          </ScrollView>
          
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => handleMontarDieta(selectedAluno)}
            >
              <Ionicons name="create" size={20} color="#007AFF" />
              <Text style={styles.editButtonText}>Editar Dieta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  // Se for aluno, mostrar tela diferente
  if (role === 'aluno') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Ionicons name="restaurant" size={40} color="#007AFF" />
          <Text style={styles.title}>Minhas Dietas</Text>
        </View>
        <Text style={styles.placeholder}>
          Suas dietas e planos alimentares aparecerão aqui em breve!
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gerenciar Dietas</Text>
        <Ionicons name="restaurant" size={32} color="white" style={styles.headerIcon} />
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchLabel}>Informe o nome ou CPF do aluno:</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Digite o nome ou CPF do aluno"
          value={searchText}
          onChangeText={setSearchText}
        />
        <TouchableOpacity style={styles.buscarButton} onPress={handleBuscar}>
          <Ionicons name="search" size={20} color="white" />
          <Text style={styles.buscarButtonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {hasSearched && (
        <View style={styles.alunosContainer}>
          {filteredAlunos.length > 0 ? (
            <FlatList
              data={filteredAlunos}
              renderItem={renderAlunoItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <View style={styles.noResultsContainer}>
              <Ionicons name="search" size={48} color="#999" />
              <Text style={styles.noResultsText}>Nenhum aluno encontrado</Text>
              <Text style={styles.noResultsSubtext}>Tente buscar com outro nome ou CPF</Text>
            </View>
          )}
        </View>
      )}

      {renderDietaModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  headerIcon: {
    marginLeft: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
  placeholder: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 32,
    marginTop: 50,
  },
  searchContainer: {
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  searchLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 16,
  },
  buscarButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buscarButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  alunosContainer: {
    padding: 20,
  },
  alunosList: {
    flex: 1,
    marginTop: 16,
    paddingHorizontal: 16,
  },
  noResultsContainer: {
    alignItems: 'center',
    padding: 40,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  alunoItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  alunoInfo: {
    flex: 1,
  },
  alunoNome: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  alunoCpf: {
    fontSize: 14,
    color: '#666',
  },
  alunoActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dietaStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  dietaStatusText: {
    fontSize: 12,
    marginLeft: 4,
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
    width: '98%',
    height: '95%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    flex: 1,
    padding: 12,
    paddingBottom: 0,
  },
  refeicaoContainer: {
    marginBottom: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  opcaoContainer: {
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  opcaoHeader: {
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  opcaoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  refeicaoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  refeicaoNome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  refeicaoHorario: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  alimentoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
    marginBottom: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  alimentoNome: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  alimentoQuantidade: {
    fontSize: 12,
    color: '#666',
    marginRight: 8,
  },
  alimentoCalorias: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  observacoesContainer: {
    marginTop: 12,
    padding: 10,
    backgroundColor: '#F0F8FF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E3F2FD',
  },
  observacoesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  observacoesText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  modalFooter: {
    padding: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    backgroundColor: '#fff',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0F8FF',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginLeft: 8,
  },
});

export default DietasScreen; 