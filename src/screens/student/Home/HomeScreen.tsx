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
import type { NavigatorScreenParams } from '@react-navigation/native';
import { styles } from './HomeScreen.styles';

type AlunoTabParamList = {
  Home: undefined;
  Workouts: NavigatorScreenParams<{
    Workouts: undefined;
    WorkoutExecution: undefined;
  }>;
  Progress: undefined;
  Dietas: undefined;
  Profile: undefined;
  RoleSelection: undefined;
};

const StudentHomeScreen = () => {
  const navigation = useNavigation<BottomTabNavigationProp<AlunoTabParamList>>();

  const handleBackToLogin = () => {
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
        <View style={styles.header}>
          <Text style={styles.greeting}>Olá, Atleta! 💪</Text>
          <Text style={styles.subtitle}>Pronto para mais um treino?</Text>
        </View>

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

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações Rápidas</Text>
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Workouts', { screen: 'WorkoutExecution' })}
            >
              <Ionicons name="play-circle" size={32} color="#007AFF" />
              <Text style={styles.actionText}>Iniciar Treino</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => navigation.navigate('Progress')}
            >
              <Ionicons name="analytics" size={32} color="#FF9500" />
              <Text style={styles.actionText}>Ver Progresso</Text>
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

export default StudentHomeScreen;
