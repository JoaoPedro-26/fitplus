import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { AlunoTabParamList } from '../types/navigation';
import { TabBar } from '../components/ui';
import { colors } from '../theme';

import HomeScreen from '../screens/student/Home';
import WorkoutsScreen from '../screens/student/Workouts';
import ClassScreen from '../screens/student/Class';
import ProgressScreen from '../screens/student/ProgressScreen';
import ProfileScreen from '../screens/student/Profile';

const Tab = createBottomTabNavigator<AlunoTabParamList>();

// As telas que abrem a partir das abas (execução, dieta, detalhes...) ficam
// no RootNavigator, para cobrir a barra de abas.
const AlunoNavigator = () => (
  <Tab.Navigator
    tabBar={(props) => <TabBar {...props} />}
    screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.bg } }}
  >
    <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
    <Tab.Screen name="Workouts" component={WorkoutsScreen} options={{ title: 'Treinos' }} />
    <Tab.Screen name="Class" component={ClassScreen} options={{ title: 'Turma' }} />
    <Tab.Screen name="Progress" component={ProgressScreen} options={{ title: 'Progresso' }} />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
  </Tab.Navigator>
);

export default AlunoNavigator;
