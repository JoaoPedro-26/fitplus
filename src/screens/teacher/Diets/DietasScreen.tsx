import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StudentSearchSection } from '../../../components';
import { useStudentSearch } from '../../../hooks';
import { mockStudents } from '../../../mocks';
import { styles } from './DietasScreen.styles';

const DietasScreen = ({ navigation }: any) => {
  const [selectedAluno, setSelectedAluno] = useState<any>(null);
  const [showDietaModal, setShowDietaModal] = useState(false);
  const {
    searchText,
    setSearchText,
    filteredItems: filteredAlunos,
    hasSearched,
    handleSearch,
  } = useStudentSearch(mockStudents);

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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gerenciar Dietas</Text>
        <Ionicons name="restaurant" size={32} color="white" style={styles.headerIcon} />
      </View>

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

export default DietasScreen; 