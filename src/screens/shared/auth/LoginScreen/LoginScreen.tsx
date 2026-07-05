import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import type { RouteProp } from '@react-navigation/native';
import { useUserRole } from '../../../../context/UserRoleContext';
import { RootStackParamList } from '../../../../types/navigation';
import { styles } from './LoginScreen.styles';

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, 'Login'>>();
  const role = route.params?.role || 'aluno';
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const { setRole } = useUserRole();

  const handleLogin = () => {
    setRole(role as 'professor' | 'aluno');
    if (role === 'professor') {
      navigation.reset({ index: 0, routes: [{ name: 'ProfessorTabs' }] });
    } else {
      navigation.reset({ index: 0, routes: [{ name: 'AlunoTabs' }] });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={28} color="#007AFF" />
      </TouchableOpacity>
      <Text style={styles.title}>Login ({role === 'professor' ? 'Professor' : 'Aluno'})</Text>
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={(text: string) => setEmail(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={(text: string) => setPassword(text)}
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default LoginScreen;
