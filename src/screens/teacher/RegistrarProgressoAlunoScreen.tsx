import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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

// Interface para os parâmetros da rota
interface RegistrarProgressoAlunoRouteParams {
  aluno: Aluno;
}

// Interface para o novo progresso
interface NovoProgresso {
  pesoAtual: string;
  gorduraCorporal: string;
  peito: string;
  cintura: string;
  braços: string;
  coxas: string;
  metaPeso: string;
  metaGordura: string;
  observacoes: string;
}

const RegistrarProgressoAlunoScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ RegistrarProgressoAluno: RegistrarProgressoAlunoRouteParams }, 'RegistrarProgressoAluno'>>();
  const { aluno } = route.params;
  const insets = useSafeAreaInsets();

  const [progresso, setProgresso] = useState<NovoProgresso>({
    pesoAtual: '',
    gorduraCorporal: '',
    peito: '',
    cintura: '',
    braços: '',
    coxas: '',
    metaPeso: '',
    metaGordura: '',
    observacoes: '',
  });

  const handleSalvar = () => {
    // Validações básicas
    if (!progresso.pesoAtual.trim()) {
      Alert.alert('Erro', 'Por favor, insira o peso atual do aluno.');
      return;
    }
    if (!progresso.gorduraCorporal.trim()) {
      Alert.alert('Erro', 'Por favor, insira a gordura corporal do aluno.');
      return;
    }

    // Aqui você implementaria a lógica para salvar o progresso
    Alert.alert(
      'Sucesso',
      `Progresso de ${aluno.nome} registrado com sucesso!`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Registrar Progresso</Text>
        <Ionicons name="add-circle" size={32} color="white" style={styles.headerIcon} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Informações do Aluno */}
          <View style={styles.alunoSection}>
            <Text style={styles.sectionTitle}>Aluno</Text>
            <View style={styles.alunoCard}>
              <View style={styles.alunoHeader}>
                <Text style={styles.alunoNome}>{aluno.nome}</Text>
                <View style={[styles.objetivoTag, { backgroundColor: getObjetivoColor(aluno.objetivo) }]}>
                  <Text style={[styles.objetivoText, { color: 'white' }]}>
                    {getObjetivoText(aluno.objetivo)}
                  </Text>
                </View>
              </View>
              
              <View style={styles.alunoInfo}>
                <Text style={styles.alunoInfoText}>CPF: {aluno.cpf}</Text>
                <Text style={styles.alunoInfoText}>Idade: {aluno.idade} anos</Text>
                <Text style={styles.alunoInfoText}>Altura: {aluno.altura} cm</Text>
                <Text style={styles.alunoInfoText}>Peso Atual: {aluno.peso} kg</Text>
                <Text style={styles.alunoInfoText}>Nível: {aluno.nivel}</Text>
                {aluno.condicaoEspecial && (
                  <Text style={styles.condicaoText}>Condição: {aluno.condicaoEspecial}</Text>
                )}
              </View>
            </View>
          </View>

          {/* Medições Atuais */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Medições Atuais</Text>
            
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Peso Atual (kg) *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="75.5"
                  value={progresso.pesoAtual}
                  onChangeText={(text) => setProgresso({ ...progresso, pesoAtual: text })}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Gordura Corp. (%) *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="18"
                  value={progresso.gorduraCorporal}
                  onChangeText={(text) => setProgresso({ ...progresso, gorduraCorporal: text })}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Medidas Corporais */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Medidas Corporais</Text>
            
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Peito (cm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="105"
                  value={progresso.peito}
                  onChangeText={(text) => setProgresso({ ...progresso, peito: text })}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Cintura (cm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="82"
                  value={progresso.cintura}
                  onChangeText={(text) => setProgresso({ ...progresso, cintura: text })}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Braços (cm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="35"
                  value={progresso.braços}
                  onChangeText={(text) => setProgresso({ ...progresso, braços: text })}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Coxas (cm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="58"
                  value={progresso.coxas}
                  onChangeText={(text) => setProgresso({ ...progresso, coxas: text })}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Novas Metas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Atualizar Metas</Text>
            
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Meta de Peso (kg)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="70"
                  value={progresso.metaPeso}
                  onChangeText={(text) => setProgresso({ ...progresso, metaPeso: text })}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Meta de Gordura (%)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="15"
                  value={progresso.metaGordura}
                  onChangeText={(text) => setProgresso({ ...progresso, metaGordura: text })}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Observações */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Observações</Text>
            
            <Text style={styles.label}>Observações sobre o progresso</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Observações sobre o progresso do aluno, mudanças notadas, etc."
              value={progresso.observacoes}
              onChangeText={(text) => setProgresso({ ...progresso, observacoes: text })}
              multiline
              numberOfLines={4}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Botão Salvar */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <TouchableOpacity style={styles.salvarButton} onPress={handleSalvar}>
          <Ionicons name="save" size={20} color="white" />
          <Text style={styles.salvarButtonText}>Salvar Progresso</Text>
        </TouchableOpacity>
      </View>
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
  headerIcon: {
    marginLeft: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  alunoSection: {
    padding: 16,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  section: {
    padding: 16,
    backgroundColor: 'white',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  alunoCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  alunoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  alunoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  objetivoTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  objetivoText: {
    fontSize: 12,
    fontWeight: '600',
  },
  alunoInfo: {
    gap: 4,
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
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  footer: {
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  salvarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
  },
  salvarButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default RegistrarProgressoAlunoScreen;
