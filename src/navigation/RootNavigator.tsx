import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';

import RoleSelectionScreen from '../screens/shared/auth/RoleSelectionScreen';
import LoginScreen from '../screens/shared/auth/LoginScreen';
import WorkoutDetailScreen from '../screens/student/WorkoutDetailScreen';
import ExerciseDetailScreen from '../screens/student/ExerciseDetailScreen';
import WorkoutExecutionScreen from '../screens/student/WorkoutExecution';
import DietasAlunoScreen from '../screens/student/StudentDiets';
import TreinoConcluidoScreen from '../screens/student/WorkoutDone';
import VideoExercicioScreen from '../screens/student/ExerciseVideo';
import GuiaMetodosScreen from '../screens/student/MethodGuide';
import HistoricoCargasScreen from '../screens/student/LoadHistory';
import MinhasCargasScreen from '../screens/student/MyLoads';
import RefeicaoScreen from '../screens/student/DietMeal';
import ObservacoesDietaScreen from '../screens/student/DietNotes';
import NovaPublicacaoScreen from '../screens/student/NewPost';
import ComentariosScreen from '../screens/student/PostComments';
import DesafioScreen from '../screens/student/Challenge';
import MontarTreinoScreen from '../screens/teacher/MountTraining';
import MontarTreinoAlunoScreen from '../screens/teacher/MountTrainingStudent';
import MontarDietaScreen from '../screens/teacher/MountDiet';
import CadastrarAlunoScreen from '../screens/teacher/RegisterStudent';
import VisualizarProgressoAlunoScreen from '../screens/teacher/ViewStudentProgress';
import RegistrarProgressoAlunoScreen from '../screens/teacher/RegisterStudentProgress';

import ProfessorNavigator from './ProfessorNavigator';
import AlunoNavigator from './AlunoNavigator';

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="ProfessorTabs" component={ProfessorNavigator} />
    <Stack.Screen name="AlunoTabs" component={AlunoNavigator} />
    <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} />
    <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
    <Stack.Screen name="WorkoutExecution" component={WorkoutExecutionScreen} options={{ gestureEnabled: false }} />
    <Stack.Screen name="WorkoutDone" component={TreinoConcluidoScreen} options={{ gestureEnabled: false }} />
    <Stack.Screen
      name="ExerciseVideo"
      component={VideoExercicioScreen}
      options={{ presentation: 'modal' }}
    />
    <Stack.Screen name="MethodGuide" component={GuiaMetodosScreen} />
    <Stack.Screen name="LoadHistory" component={HistoricoCargasScreen} />
    <Stack.Screen name="MyLoads" component={MinhasCargasScreen} />
    <Stack.Screen name="Diet" component={DietasAlunoScreen} />
    <Stack.Screen name="DietMeal" component={RefeicaoScreen} />
    <Stack.Screen name="DietNotes" component={ObservacoesDietaScreen} />
    <Stack.Screen name="NewPost" component={NovaPublicacaoScreen} options={{ presentation: 'modal' }} />
    <Stack.Screen name="PostComments" component={ComentariosScreen} />
    <Stack.Screen name="Challenge" component={DesafioScreen} />
    <Stack.Screen name="MontarTreino" component={MontarTreinoScreen} />
    <Stack.Screen name="MontarTreinoAluno" component={MontarTreinoAlunoScreen} />
    <Stack.Screen name="MontarDieta" component={MontarDietaScreen} />
    <Stack.Screen name="CadastrarAluno" component={CadastrarAlunoScreen} />
    <Stack.Screen name="VisualizarProgressoAluno" component={VisualizarProgressoAlunoScreen} />
    <Stack.Screen name="RegistrarProgressoAluno" component={RegistrarProgressoAlunoScreen} />
  </Stack.Navigator>
);

export default RootNavigator;
