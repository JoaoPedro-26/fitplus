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
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface NovoAluno {
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  idade: string;
  altura: string;
  peso: string;
  objetivo: 'hipertrofia' | 'emagrecimento' | 'força' | 'resistência' | 'saúde';
  nivel: 'iniciante' | 'intermediário' | 'avançado';
  condicaoEspecial: string;
  observacoes: string;
}

const CadastrarAlunoScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  
  const [aluno, setAluno] = useState<NovoAluno>({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    idade: '',
    altura: '',
    peso: '',
    objetivo: 'hipertrofia',
    nivel: 'iniciante',
    condicaoEspecial: '',
    observacoes: '',
  });

  const handleSalvar = () => {
    // Validações básicas
    if (!aluno.nome.trim()) {
      Alert.alert('Erro', 'Por favor, insira o nome do aluno.');
      return;
    }
    if (!aluno.cpf.trim()) {
      Alert.alert('Erro', 'Por favor, insira o CPF do aluno.');
      return;
    }
    if (!aluno.email.trim()) {
      Alert.alert('Erro', 'Por favor, insira o e-mail do aluno.');
      return;
    }
    if (!aluno.idade.trim()) {
      Alert.alert('Erro', 'Por favor, insira a idade do aluno.');
      return;
    }

    // Aqui você implementaria a lógica para salvar o aluno
    Alert.alert(
      'Sucesso',
      `Aluno ${aluno.nome} cadastrado com sucesso!`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const formatarCPF = (text: string) => {
    const numbers = text.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
  };

  const formatarTelefone = (text: string) => {
    const numbers = text.replace(/\D/g, '');
    if (numbers.length <= 2) return `(${numbers}`;
    if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 10) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cadastrar Aluno</Text>
        <Ionicons name="person-add" size={32} color="white" style={styles.headerIcon} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Informações Pessoais */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Pessoais</Text>
            
            <Text style={styles.label}>Nome Completo *</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite o nome completo"
              value={aluno.nome}
              onChangeText={(text) => setAluno({ ...aluno, nome: text })}
            />

            <Text style={styles.label}>CPF *</Text>
            <TextInput
              style={styles.input}
              placeholder="000.000.000-00"
              value={aluno.cpf}
              onChangeText={(text) => setAluno({ ...aluno, cpf: formatarCPF(text) })}
              keyboardType="numeric"
              maxLength={14}
            />

            <Text style={styles.label}>E-mail *</Text>
            <TextInput
              style={styles.input}
              placeholder="exemplo@email.com"
              value={aluno.email}
              onChangeText={(text) => setAluno({ ...aluno, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Telefone</Text>
            <TextInput
              style={styles.input}
              placeholder="(00) 00000-0000"
              value={aluno.telefone}
              onChangeText={(text) => setAluno({ ...aluno, telefone: formatarTelefone(text) })}
              keyboardType="numeric"
              maxLength={15}
            />
          </View>

          {/* Informações Físicas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Físicas</Text>
            
            <View style={styles.row}>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Idade *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="25"
                  value={aluno.idade}
                  onChangeText={(text) => setAluno({ ...aluno, idade: text })}
                  keyboardType="numeric"
                  maxLength={3}
                />
              </View>
              <View style={styles.halfInput}>
                <Text style={styles.label}>Altura (cm)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="175"
                  value={aluno.altura}
                  onChangeText={(text) => setAluno({ ...aluno, altura: text })}
                  keyboardType="numeric"
                  maxLength={3}
                />
              </View>
            </View>

            <Text style={styles.label}>Peso (kg)</Text>
            <TextInput
              style={styles.input}
              placeholder="70.5"
              value={aluno.peso}
              onChangeText={(text) => setAluno({ ...aluno, peso: text })}
              keyboardType="numeric"
            />
          </View>

          {/* Objetivos e Nível */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Objetivos e Nível</Text>
            
            <Text style={styles.label}>Objetivo Principal</Text>
            <View style={styles.optionsContainer}>
              {['hipertrofia', 'emagrecimento', 'força', 'resistência', 'saúde'].map((obj) => (
                <TouchableOpacity
                  key={obj}
                  style={[
                    styles.optionButton,
                    aluno.objetivo === obj && styles.optionButtonSelected
                  ]}
                  onPress={() => setAluno({ ...aluno, objetivo: obj as any })}
                >
                  <Text style={[
                    styles.optionButtonText,
                    aluno.objetivo === obj && styles.optionButtonTextSelected
                  ]}>
                    {obj === 'hipertrofia' ? 'Hipertrofia' :
                     obj === 'emagrecimento' ? 'Emagrecimento' :
                     obj === 'força' ? 'Força' :
                     obj === 'resistência' ? 'Resistência' : 'Saúde'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Nível de Experiência</Text>
            <View style={styles.optionsContainer}>
              {['iniciante', 'intermediário', 'avançado'].map((niv) => (
                <TouchableOpacity
                  key={niv}
                  style={[
                    styles.optionButton,
                    aluno.nivel === niv && styles.optionButtonSelected
                  ]}
                  onPress={() => setAluno({ ...aluno, nivel: niv as any })}
                >
                  <Text style={[
                    styles.optionButtonText,
                    aluno.nivel === niv && styles.optionButtonTextSelected
                  ]}>
                    {niv === 'iniciante' ? 'Iniciante' :
                     niv === 'intermediário' ? 'Intermediário' : 'Avançado'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Condições Especiais e Observações */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Adicionais</Text>
            
            <Text style={styles.label}>Condições Especiais</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Ex: Problema no joelho, diabetes, etc."
              value={aluno.condicaoEspecial}
              onChangeText={(text) => setAluno({ ...aluno, condicaoEspecial: text })}
              multiline
              numberOfLines={3}
            />

            <Text style={styles.label}>Observações</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Observações adicionais sobre o aluno..."
              value={aluno.observacoes}
              onChangeText={(text) => setAluno({ ...aluno, observacoes: text })}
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
          <Text style={styles.salvarButtonText}>Cadastrar Aluno</Text>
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
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#007AFF',
    backgroundColor: 'white',
    marginRight: 8,
    marginBottom: 8,
  },
  optionButtonSelected: {
    backgroundColor: '#007AFF',
  },
  optionButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  optionButtonTextSelected: {
    color: 'white',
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

export default CadastrarAlunoScreen;

