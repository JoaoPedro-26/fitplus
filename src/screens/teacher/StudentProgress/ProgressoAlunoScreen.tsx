import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StudentSearchSection } from '../../../components';
import { useStudentSearch } from '../../../hooks';
import { mockStudents, type MockStudent } from '../../../mocks';
import { styles } from './ProgressoAlunoScreen.styles';

const ProgressoAlunoScreen = () => {
  const navigation = useNavigation();

  const {
    searchText,
    setSearchText,
    filteredItems: filteredAlunos,
    hasSearched,
    handleSearch,
  } = useStudentSearch(mockStudents);

  const handleVerProgresso = (aluno: MockStudent) => {
    (navigation as any).navigate('VisualizarProgressoAluno', { aluno });
  };

  const handleRegistrarProgresso = (aluno: MockStudent) => {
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

  const renderAlunoCard = ({ item }: { item: MockStudent }) => (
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
        <StudentSearchSection
          value={searchText}
          onChangeText={setSearchText}
          onSearch={handleSearch}
        />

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

export default ProgressoAlunoScreen;