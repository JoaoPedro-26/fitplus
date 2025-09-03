import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Interface para os dados do aluno
interface Aluno {
  id: string;
  nome: string;
  cpf: string;
  idade: number;
  altura: number;
  peso: number;
  objetivo: 'hipertrofia' | 'emagrecimento' | 'força' | 'resistência' | 'saúde';
  condicaoEspecial?: string;
  nivel: 'iniciante' | 'intermediário' | 'avançado';
}

// Dados mockados dos alunos
const alunosMock: Aluno[] = [
  {
    id: '1',
    nome: 'João Silva',
    cpf: '123.456.789-00',
    idade: 28,
    altura: 175,
    peso: 75,
    objetivo: 'hipertrofia',
    nivel: 'intermediário',
  },
  {
    id: '2',
    nome: 'Maria Santos',
    cpf: '987.654.321-00',
    idade: 32,
    altura: 165,
    peso: 68,
    objetivo: 'emagrecimento',
    condicaoEspecial: 'Problema no joelho',
    nivel: 'iniciante',
  },
  {
    id: '3',
    nome: 'Pedro Oliveira',
    cpf: '456.789.123-00',
    idade: 25,
    altura: 180,
    peso: 82,
    objetivo: 'força',
    nivel: 'avançado',
  },
];

const MontarTreinoScreen = () => {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const [filteredAlunos, setFilteredAlunos] = useState<Aluno[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (text: string) => {
    setSearchText(text);
  };

  const handleBuscar = () => {
    setHasSearched(true);
    if (searchText.trim() === '') {
      setFilteredAlunos(alunosMock);
    } else {
      const filtered = alunosMock.filter(
        (aluno) =>
          aluno.nome.toLowerCase().includes(searchText.toLowerCase()) ||
          aluno.cpf.replace(/[.-]/g, '').includes(searchText.replace(/[.-]/g, ''))
      );
      setFilteredAlunos(filtered);
    }
  };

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

  const handleAlunoPress = (aluno: Aluno) => {
    // Navegar para a tela de montagem de treino específica do aluno
    (navigation as any).navigate('MontarTreinoAluno', { aluno });
  };

  const renderAlunoCard = ({ item }: { item: Aluno }) => (
    <TouchableOpacity
      style={styles.alunoCard}
      onPress={() => handleAlunoPress(item)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.alunoInfo}>
          <Text style={styles.alunoNome}>{item.nome}</Text>
          <Text style={styles.alunoCPF}>{item.cpf}</Text>
        </View>
        <View style={styles.objetivoTag}>
          <Text style={[styles.objetivoText, { color: getObjetivoColor(item.objetivo) }]}>
            {getObjetivoText(item.objetivo)}
          </Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.infoRow}>
          <Ionicons name="person" size={16} color="#666" />
          <Text style={styles.infoText}>{item.idade} anos</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="resize" size={16} color="#666" />
          <Text style={styles.infoText}>{item.altura}cm</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="fitness" size={16} color="#666" />
          <Text style={styles.infoText}>{item.peso}kg</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="star" size={16} color="#666" />
          <Text style={styles.infoText}>Nível {item.nivel}</Text>
        </View>
      </View>

      {item.condicaoEspecial && (
        <View style={styles.condicaoContainer}>
          <Ionicons name="warning" size={16} color="#FF9500" />
          <Text style={styles.condicaoText}>{item.condicaoEspecial}</Text>
        </View>
      )}

      <View style={styles.cardFooter}>
        <TouchableOpacity
          style={styles.montarButton}
          onPress={() => handleAlunoPress(item)}
        >
          <Ionicons name="create" size={16} color="white" />
          <Text style={styles.montarButtonText}>Montar Treino</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Montar Treino</Text>
        <Ionicons name="create" size={32} color="white" style={styles.headerIcon} />
      </View>

      {/* Botão Cadastrar Aluno */}
      <View style={styles.cadastrarContainer}>
        <TouchableOpacity
          style={styles.cadastrarButton}
          onPress={() => {
            // Navegar para CadastrarAluno usando getParent para acessar o stack principal
            const parent = (navigation as any).getParent();
            if (parent) {
              parent.navigate('CadastrarAluno');
            } else {
              (navigation as any).navigate('CadastrarAluno');
            }
          }}
        >
          <Ionicons name="person-add" size={20} color="white" />
          <Text style={styles.cadastrarButtonText}>Cadastrar Novo Aluno</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nome ou CPF..."
            value={searchText}
            onChangeText={handleSearch}
            placeholderTextColor="#999"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.buscarButton} onPress={handleBuscar}>
          <Ionicons name="search" size={20} color="white" />
          <Text style={styles.buscarButtonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {hasSearched && (
        <FlatList
          data={filteredAlunos}
          renderItem={renderAlunoCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  searchContainer: {
    padding: 16,
    backgroundColor: 'white',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  buscarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 12,
    justifyContent: 'center',
  },
  buscarButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  cadastrarContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  cadastrarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#34C759',
    borderRadius: 12,
    paddingVertical: 16,
  },
  cadastrarButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  listContainer: {
    padding: 16,
  },
  alunoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  alunoInfo: {
    flex: 1,
  },
  alunoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  alunoCPF: {
    fontSize: 14,
    color: '#666',
  },
  objetivoTag: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  objetivoText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardBody: {
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  condicaoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3CD',
    padding: 8,
    borderRadius: 6,
    marginBottom: 12,
  },
  condicaoText: {
    fontSize: 12,
    color: '#856404',
    marginLeft: 6,
    flex: 1,
  },
  cardFooter: {
    alignItems: 'flex-end',
  },
  montarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  montarButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});

export default MontarTreinoScreen;