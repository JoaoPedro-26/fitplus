import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList, ProfessorStackParamList, AlunoStackParamList, WorkoutsStackParamList } from '../types';

// Screens compartilhadas
import HomeScreen from '../screens/HomeScreen';
import ExercisesScreen from '../screens/ExercisesScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import WorkoutDetailScreen from '../screens/WorkoutDetailScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import LoginScreen from '../screens/LoginScreen';

// Screens do Professor
import DietasScreen from '../screens/teacher/Diets/DietasScreen';
import MontarDietaScreen from '../screens/teacher/MountDiet/MontarDietaScreen';
import ProgressoAlunoScreen from '../screens/teacher/StudentProgress/ProgressoAlunoScreen';
import MontarTreinoScreen from '../screens/teacher/MountTraining/MontarTreinoScreen';
import MontarTreinoAlunoScreen from '../screens/teacher/MountTrainingStudent/MontarTreinoAlunoScreen';
import CadastrarAlunoScreen from '../screens/teacher/RegisterStudent/CadastrarAlunoScreen';
import VisualizarProgressoAlunoScreen from '../screens/teacher/ViewStudentProgress/VisualizarProgressoAlunoScreen';
import RegistrarProgressoAlunoScreen from '../screens/teacher/RegisterStudentProgress/RegistrarProgressoAlunoScreen';

// Screens do Aluno
import WorkoutsScreen from '../screens/student/WorkoutsScreen/WorkoutsScreen';
import WorkoutExecutionScreen from '../screens/student/WorkoutExecutionScreen/WorkoutExecutionScreen';
import DietasAlunoScreen from '../screens/student/DietasAlunoScreen/DietasAlunoScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator<RootStackParamList>();
const ProfessorStack = createStackNavigator<ProfessorStackParamList>();
const AlunoStack = createStackNavigator<AlunoStackParamList>();
const WorkoutsStack = createStackNavigator<WorkoutsStackParamList>();

const ProfessorHomeStack = () => (
  <ProfessorStack.Navigator screenOptions={{ headerShown: false }}>
    <ProfessorStack.Screen name="Home" component={HomeScreen} />
    <ProfessorStack.Screen name="ProgressoAluno" component={ProgressoAlunoScreen} />
    <ProfessorStack.Screen name="MontarTreino" component={MontarTreinoScreen} />
    <ProfessorStack.Screen name="MontarTreinoAluno" component={MontarTreinoAlunoScreen} />
    <ProfessorStack.Screen name="MontarDieta" component={MontarDietaScreen} />
  </ProfessorStack.Navigator>
);

const AlunoHomeStack = () => (
  <AlunoStack.Navigator screenOptions={{ headerShown: false }}>
    <AlunoStack.Screen name="Home" component={HomeScreen} />
    <AlunoStack.Screen name="WorkoutExecution" component={WorkoutExecutionScreen} />
  </AlunoStack.Navigator>
);

const WorkoutsHomeStack = () => (
  <WorkoutsStack.Navigator screenOptions={{ headerShown: false }}>
    <WorkoutsStack.Screen name="Workouts" component={WorkoutsScreen} />
    <WorkoutsStack.Screen name="WorkoutExecution" component={WorkoutExecutionScreen} />
  </WorkoutsStack.Navigator>
);

// Tabs para Professor
const ProfessorTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap;
        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Exercises') iconName = focused ? 'create' : 'create-outline';
        else if (route.name === 'Progress') iconName = focused ? 'trending-up' : 'trending-up-outline';
        else if (route.name === 'Dietas') iconName = focused ? 'restaurant' : 'restaurant-outline';
        else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
        else iconName = 'help-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#007AFF',
      tabBarInactiveTintColor: 'gray',
      headerShown: false,
      tabBarItemStyle: { flex: 1 },
    })}
  >
    <Tab.Screen name="Home" component={ProfessorHomeStack} options={{ title: 'Início' }} />
    <Tab.Screen name="Exercises" component={MontarTreinoScreen} options={{ title: 'Montar Treino' }} />
    <Tab.Screen name="Progress" component={ProgressoAlunoScreen} options={{ title: 'Progresso' }} />
    <Tab.Screen name="Dietas" component={DietasScreen} options={{ title: 'Dietas' }} />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
  </Tab.Navigator>
);

// Tabs para Aluno
const AlunoTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap;
        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Workouts') iconName = focused ? 'fitness' : 'fitness-outline';
        else if (route.name === 'Progress') iconName = focused ? 'trending-up' : 'trending-up-outline';
        else if (route.name === 'Dietas') iconName = focused ? 'restaurant' : 'restaurant-outline';
        else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
        else iconName = 'help-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#007AFF',
      tabBarInactiveTintColor: 'gray',
      headerShown: false,
      tabBarItemStyle: { flex: 1 },
    })}
  >
    <Tab.Screen name="Home" component={AlunoHomeStack} options={{ title: 'Início' }} />
    <Tab.Screen name="Workouts" component={WorkoutsHomeStack} options={{ title: 'Treinos' }} />
    <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: 'Progresso' }} />
    <Tab.Screen name="Dietas" component={DietasAlunoScreen} options={{ title: 'Dietas' }} />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
  </Tab.Navigator>
);

// Stack principal
const RootStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="ProfessorTabs" component={ProfessorTabs} />
    <Stack.Screen name="AlunoTabs" component={AlunoTabs} />
    {/* Rotas extras para navegação interna dos tabs */}
    <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} />
    <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
    <Stack.Screen name="MontarTreino" component={MontarTreinoScreen} />
    <Stack.Screen name="MontarTreinoAluno" component={MontarTreinoAlunoScreen} />
    <Stack.Screen name="MontarDieta" component={MontarDietaScreen} />
    <Stack.Screen name="CadastrarAluno" component={CadastrarAlunoScreen} />
    <Stack.Screen name="VisualizarProgressoAluno" component={VisualizarProgressoAlunoScreen} />
    <Stack.Screen name="RegistrarProgressoAluno" component={RegistrarProgressoAlunoScreen} />
  </Stack.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
};

export default AppNavigator; 