import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { styles } from './MontarTreinoScreen.styles';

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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Montar Treino</Text>
        <Ionicons name="create" size={32} color="white" style={styles.headerIcon} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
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
          <View style={styles.listContainer}>
            {filteredAlunos.map((aluno) => (
              <TouchableOpacity
                key={aluno.id}
                style={styles.alunoCard}
                onPress={() => handleAlunoPress(aluno)}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.alunoInfo}>
                    <Text style={styles.alunoNome}>{aluno.nome}</Text>
                    <Text style={styles.alunoCPF}>{aluno.cpf}</Text>
                  </View>
                  <View style={styles.objetivoTag}>
                    <Text style={[styles.objetivoText, { color: getObjetivoColor(aluno.objetivo) }]}>
                      {getObjetivoText(aluno.objetivo)}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardBody}>
                  <View style={styles.infoRow}>
                    <Ionicons name="person" size={16} color="#666" />
                    <Text style={styles.infoText}>{aluno.idade} anos</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Ionicons name="resize" size={16} color="#666" />
                    <Text style={styles.infoText}>{aluno.altura}cm</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Ionicons name="fitness" size={16} color="#666" />
                    <Text style={styles.infoText}>{aluno.peso}kg</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Ionicons name="star" size={16} color="#666" />
                    <Text style={styles.infoText}>Nível {aluno.nivel}</Text>
                  </View>
                </View>

                {aluno.condicaoEspecial && (
                  <View style={styles.condicaoContainer}>
                    <Ionicons name="warning" size={16} color="#FF9500" />
                    <Text style={styles.condicaoText}>{aluno.condicaoEspecial}</Text>
                  </View>
                )}

                <View style={styles.cardFooter}>
                  <TouchableOpacity
                    style={styles.montarButton}
                    onPress={() => handleAlunoPress(aluno)}
                  >
                    <Ionicons name="create" size={16} color="white" />
                    <Text style={styles.montarButtonText}>Montar Treino</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default MontarTreinoScreen;