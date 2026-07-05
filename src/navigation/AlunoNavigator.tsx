import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { AlunoStackParamList, WorkoutsStackParamList } from '../types/navigation';

import HomeScreen from '../screens/student/Home';
import ProfileScreen from '../screens/student/Profile';
import WorkoutsScreen from '../screens/student/Workouts';
import WorkoutExecutionScreen from '../screens/student/WorkoutExecution';
import DietasAlunoScreen from '../screens/student/StudentDiets';
import ProgressScreen from '../screens/student/ProgressScreen';

const Tab = createBottomTabNavigator();
const AlunoStack = createStackNavigator<AlunoStackParamList>();
const WorkoutsStack = createStackNavigator<WorkoutsStackParamList>();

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

const AlunoNavigator = () => (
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

export default AlunoNavigator;
