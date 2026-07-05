import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { ProfessorStackParamList } from '../types/navigation';

import HomeScreen from '../screens/teacher/Home';
import ProfileScreen from '../screens/teacher/Profile';
import DietasScreen from '../screens/teacher/Diets';
import MontarDietaScreen from '../screens/teacher/MountDiet';
import ProgressoAlunoScreen from '../screens/teacher/StudentProgress';
import MontarTreinoScreen from '../screens/teacher/MountTraining';
import MontarTreinoAlunoScreen from '../screens/teacher/MountTrainingStudent';

const Tab = createBottomTabNavigator();
const ProfessorStack = createStackNavigator<ProfessorStackParamList>();

const ProfessorHomeStack = () => (
  <ProfessorStack.Navigator screenOptions={{ headerShown: false }}>
    <ProfessorStack.Screen name="Home" component={HomeScreen} />
    <ProfessorStack.Screen name="ProgressoAluno" component={ProgressoAlunoScreen} />
    <ProfessorStack.Screen name="MontarTreino" component={MontarTreinoScreen} />
    <ProfessorStack.Screen name="MontarTreinoAluno" component={MontarTreinoAlunoScreen} />
    <ProfessorStack.Screen name="MontarDieta" component={MontarDietaScreen} />
  </ProfessorStack.Navigator>
);

const ProfessorNavigator = () => (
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

export default ProfessorNavigator;
