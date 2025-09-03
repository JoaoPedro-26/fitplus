import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NavigatorScreenParams } from '@react-navigation/native';
import { useUserRole } from '../context/UserRoleContext';

// Defina o tipo das rotas do Tab Navigator
type RootTabParamList = {
  Home: undefined;
  Workouts: NavigatorScreenParams<{
    Workouts: undefined;
    WorkoutExecution: undefined;
  }>;
  Exercises: undefined;
  Progress: undefined;
  Profile: undefined;
  ProgressoAluno: undefined;
  Dietas: undefined;
  RoleSelection: undefined;
  CadastrarAluno: undefined;
};

const HomeScreen = () => {
  const navigation = useNavigation<BottomTabNavigationProp<RootTabParamList>>();
  const { role } = useUserRole();

  const handleBackToLogin = () => {
    // Navegar de volta para a tela de login
    navigation.reset({
      index: 0,
      routes: [{ name: 'RoleSelection' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
        <Ionicons name="arrow-back" size={28} color="#007AFF" />
      </TouchableOpacity>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Olá, Atleta! 💪</Text>
          <Text style={styles.subtitle}>Pronto para mais um treino?</Text>
        </View>

        {/* Quick Stats - só para aluno */}
        {role !== 'professor' && (
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="calendar" size={24} color="#007AFF" />
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Treinos esta semana</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="time" size={24} color="#34C759" />
              <Text style={styles.statNumber}>45</Text>
              <Text style={styles.statLabel}>Minutos médios</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="trophy" size={24} color="#FF9500" />
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Dias seguidos</Text>
            </View>
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View style={styles.actionsContainer}>
            {/* Só aluno vê Iniciar Treino */}
            {role !== 'professor' && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Workouts', { screen: 'WorkoutExecution' })}>
                <Ionicons name="play-circle" size={32} color="#007AFF" />
                <Text style={styles.actionText}>Iniciar Treino</Text>
              </TouchableOpacity>
            )}
            {/* Montar Treino para professores */}
            {role === 'professor' && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  // Navegar para a aba Exercises (Montar Treino) para ativar o ícone
                  navigation.navigate('Exercises');
                }}
              >
                <Ionicons name="add-circle" size={32} color="#34C759" />
                <Text style={styles.actionText}>Montar Treino</Text>
              </TouchableOpacity>
            )}
            
            {/* Card de Cadastrar Aluno para professores */}
            {role === 'professor' && (
              <TouchableOpacity
                style={styles.actionButton}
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
                <Ionicons name="person-add" size={32} color="#5856D6" />
                <Text style={styles.actionText}>Cadastrar Aluno</Text>
              </TouchableOpacity>
              )}
            
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => {
                if (role === 'professor') {
                  navigation.navigate('ProgressoAluno');
                } else {
                  navigation.navigate('Progress');
                }
              }}
            >
              <Ionicons name="analytics" size={32} color="#FF9500" />
              <Text style={styles.actionText}>{role === 'professor' ? 'Ver Progresso do Aluno' : 'Ver Progresso'}</Text>
            </TouchableOpacity>
            
            {/* Card de Dietas para alunos */}
            {role !== 'professor' && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Dietas')}
              >
                <Ionicons name="restaurant" size={32} color="#FF6B6B" />
                <Text style={styles.actionText}>Dietas</Text>
              </TouchableOpacity>
            )}
            
            {/* Card de Dietas para professores */}
            {role === 'professor' && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('Dietas')}
              >
                <Ionicons name="restaurant" size={32} color="#FF6B6B" />
                <Text style={styles.actionText}>Dietas</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Recent Workouts - só para alunos */}
        {role !== 'professor' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Treinos Recentes</Text>
            <View style={styles.workoutCard}>
              <View style={styles.workoutHeader}>
                <Text style={styles.workoutName}>Treino A - Peito e Tríceps</Text>
                <Text style={styles.workoutDate}>Hoje, 14:30</Text>
              </View>
              <View style={styles.workoutStats}>
                <Text style={styles.workoutStat}>45 min • 8 exercícios</Text>
                <Ionicons name="checkmark-circle" size={20} color="#34C759" />
              </View>
            </View>
            <View style={styles.workoutCard}>
              <View style={styles.workoutHeader}>
                <Text style={styles.workoutName}>Treino B - Costas e Bíceps</Text>
                <Text style={styles.workoutDate}>Ontem, 15:00</Text>
              </View>
              <View style={styles.workoutStats}>
                <Text style={styles.workoutStat}>50 min • 7 exercícios</Text>
                <Ionicons name="checkmark-circle" size={20} color="#34C759" />
              </View>
            </View>
          </View>
        )}

        {/* Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dica do Dia</Text>
          <View style={styles.tipCard}>
            <Ionicons name="bulb" size={24} color="#FF9500" />
            <Text style={styles.tipText}>
              Mantenha-se hidratado durante o treino! Beba água a cada 15-20 minutos de exercício.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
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
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
    textAlign: 'center',
  },
  workoutCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  workoutDate: {
    fontSize: 12,
    color: '#666',
  },
  workoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  workoutStat: {
    fontSize: 14,
    color: '#666',
  },
  tipCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default HomeScreen; 