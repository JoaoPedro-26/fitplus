import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { styles } from './HomeScreen.styles';

type ProfessorTabParamList = {
  Home: undefined;
  Exercises: undefined;
  Progress: undefined;
  ProgressoAluno: undefined;
  Dietas: undefined;
  Profile: undefined;
  RoleSelection: undefined;
  CadastrarAluno: undefined;
};

const ProfessorHomeScreen = () => {
  const navigation = useNavigation<BottomTabNavigationProp<ProfessorTabParamList>>();

  const handleBackToLogin = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'RoleSelection' }],
    });
  };

  const navigateToCadastrarAluno = () => {
    const parent = navigation.getParent();
    if (parent) {
      parent.navigate('CadastrarAluno' as never);
    } else {
      navigation.navigate('CadastrarAluno' as never);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
        <Ionicons name="arrow-back" size={28} color="#007AFF" />
      </TouchableOpacity>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Olá, Professor!</Text>
          <Text style={styles.subtitle}>Gerencie seus alunos e treinos</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Exercises')}
            >
              <Ionicons name="add-circle" size={32} color="#34C759" />
              <Text style={styles.actionText}>Montar Treino</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={navigateToCadastrarAluno}>
              <Ionicons name="person-add" size={32} color="#5856D6" />
              <Text style={styles.actionText}>Cadastrar Aluno</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('ProgressoAluno')}
            >
              <Ionicons name="analytics" size={32} color="#FF9500" />
              <Text style={styles.actionText}>Ver Progresso do Aluno</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Dietas')}
            >
              <Ionicons name="restaurant" size={32} color="#FF6B6B" />
              <Text style={styles.actionText}>Dietas</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dica do Dia</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#FF9500" />
            <Text style={styles.tipText}>
              Revise o progresso dos alunos semanalmente para ajustar treinos e dietas com mais precisão.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfessorHomeScreen;
