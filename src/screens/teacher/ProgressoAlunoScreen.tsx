import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Dimensions, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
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

const ProgressoAlunoScreen = () => {
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState('');
  const [filteredAlunos, setFilteredAlunos] = useState<Aluno[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Dados mockados de alunos
  const alunosMock: Aluno[] = [
    {
      id: '1',
      nome: 'João Pedro da Silva',
      cpf: '123.456.789-00',
      idade: 28,
      altura: 175,
      peso: 75.5,
      objetivo: 'emagrecimento',
      nivel: 'intermediário',
      condicaoEspecial: 'Problema no joelho direito',
    },
    {
      id: '2',
      nome: 'Maria Santos Oliveira',
      cpf: '987.654.321-00',
      idade: 32,
      altura: 162,
      peso: 68.0,
      objetivo: 'hipertrofia',
      nivel: 'avançado',
    },
    {
      id: '3',
      nome: 'Carlos Eduardo Costa',
      cpf: '456.789.123-00',
      idade: 25,
      altura: 180,
      peso: 82.0,
      objetivo: 'força',
      nivel: 'iniciante',
    },
  ];

  const handleBuscar = () => {
    if (searchText.trim()) {
      const filtered = alunosMock.filter(aluno =>
        aluno.nome.toLowerCase().includes(searchText.toLowerCase()) ||
        aluno.cpf.replace(/\D/g, '').includes(searchText.replace(/\D/g, ''))
      );
      setFilteredAlunos(filtered);
    } else {
      setFilteredAlunos(alunosMock);
    }
    setHasSearched(true);
  };

  const handleVerProgresso = (aluno: Aluno) => {
    (navigation as any).navigate('VisualizarProgressoAluno', { aluno });
  };

  const handleRegistrarProgresso = (aluno: Aluno) => {
    (navigation as any).navigate('RegistrarProgressoAluno', { aluno });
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

  const renderAlunoCard = ({ item }: { item: Aluno }) => (
    <View style={styles.alunoCard}>
      <View style={styles.alunoHeader}>
        <Text style={styles.alunoNome}>{item.nome}</Text>
        <View style={[styles.objetivoTag, { backgroundColor: getObjetivoColor(item.objetivo) }]}>
          <Text style={[styles.objetivoText, { color: 'white' }]}>
            {getObjetivoText(item.objetivo)}
          </Text>
        </View>
      </View>
      
      <View style={styles.alunoInfo}>
        <Text style={styles.alunoInfoText}>CPF: {item.cpf}</Text>
        <Text style={styles.alunoInfoText}>Idade: {item.idade} anos</Text>
        <Text style={styles.alunoInfoText}>Altura: {item.altura} cm</Text>
        <Text style={styles.alunoInfoText}>Peso: {item.peso} kg</Text>
        <Text style={styles.alunoInfoText}>Nível: {item.nivel}</Text>
        {item.condicaoEspecial && (
          <Text style={styles.condicaoText}>Condição: {item.condicaoEspecial}</Text>
        )}
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.verProgressoButton]} 
          onPress={() => handleVerProgresso(item)}
        >
          <Ionicons name="trending-up" size={20} color="white" />
          <Text style={styles.actionButtonText}>Ver Progresso</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.registrarProgressoButton]} 
          onPress={() => handleRegistrarProgresso(item)}
        >
          <Ionicons name="add-circle" size={20} color="white" />
          <Text style={styles.actionButtonText}>Registrar Progresso</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Progresso</Text>
        <Ionicons name="trending-up" size={32} color="white" style={styles.headerIcon} />
      </View>
      
      <ScrollView style={styles.scrollView}>
                 {/* Campo de busca */}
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

        {/* Lista de alunos */}
        {hasSearched && (
          <View style={styles.alunosContainer}>
            {filteredAlunos.length > 0 ? (
              <FlatList
                data={filteredAlunos}
                renderItem={renderAlunoCard}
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
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  scrollView: { 
    flex: 1 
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
  alunoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  alunoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  alunoNome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  objetivoTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  objetivoText: {
    fontSize: 12,
    fontWeight: '600',
  },
  alunoInfo: {
    gap: 8,
    marginBottom: 20,
  },
  alunoInfoText: {
    fontSize: 14,
    color: '#666',
  },
  condicaoText: {
    fontSize: 14,
    color: '#FF9500',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 8,
  },
  verProgressoButton: {
    backgroundColor: '#007AFF',
  },
  registrarProgressoButton: {
    backgroundColor: '#34C759',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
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
});

export default ProgressoAlunoScreen; 