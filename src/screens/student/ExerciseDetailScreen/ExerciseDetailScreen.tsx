import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { styles } from './ExerciseDetailScreen.styles';
import type { RootStackParamList } from '../../../types/navigation';

const ExerciseDetailScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ExerciseDetail'>>();
  const { exerciseName } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{exerciseName || 'Detalhes do Exercício'}</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Detalhes do Exercício</Text>
          <Text style={styles.description}>
            Aqui você encontrará informações detalhadas sobre o exercício selecionado.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ExerciseDetailScreen; 