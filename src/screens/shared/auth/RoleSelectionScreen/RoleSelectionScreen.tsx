import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';import { styles } from './RoleSelectionScreen.styles';


const RoleSelectionScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Você é professor ou aluno?</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login', { role: 'professor' })}>
          <Ionicons name="school" size={32} color="#007AFF" />
          <Text style={styles.buttonText}>Professor</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login', { role: 'aluno' })}>
          <Ionicons name="person" size={32} color="#34C759" />
          <Text style={styles.buttonText}>Aluno</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};



export default RoleSelectionScreen; 