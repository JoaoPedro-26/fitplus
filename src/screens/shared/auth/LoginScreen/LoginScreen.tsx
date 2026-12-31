import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { useUserRole } from '../../../../context/UserRoleContext';
import { RootStackParamList } from '../../../../types/navigation';
import { Button, Muted } from '../../../../components/ui';
import { colors } from '../../../../theme';
import { styles } from './LoginScreen.styles';

/** Halter desenhado no fundo do cabeçalho laranja. */
const Dumbbell = () => (
  <Svg width={360} height={200} viewBox="0 0 360 200" fill={colors.onPrimary}>
    <Rect x={20} y={55} width={28} height={90} rx={10} />
    <Rect x={56} y={25} width={40} height={150} rx={14} />
    <Rect x={96} y={88} width={168} height={24} />
    <Rect x={264} y={25} width={40} height={150} rx={14} />
    <Rect x={312} y={55} width={28} height={90} rx={10} />
  </Svg>
);

const LoginScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Login'>>();
  const role = route.params?.role || 'aluno';
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepConnected, setKeepConnected] = useState(true);
  const { setRole } = useUserRole();

  // Login de exemplo: não valida e-mail nem senha (sem backend).
  const handleLogin = () => {
    setRole(role);
    navigation.reset({ index: 0, routes: [{ name: role === 'professor' ? 'ProfessorTabs' : 'AlunoTabs' }] });
  };

  const subtitle =
    role === 'professor' ? 'Entre como professor para ver seus alunos.' : 'Entre como aluno para ver o treino de hoje.';

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" bounces={false}>
          <SafeAreaView edges={['top']} style={styles.hero}>
            <View style={styles.heroArt} pointerEvents="none">
              <Dumbbell />
            </View>
            <View style={styles.heroTop}>
              <Pressable
                style={styles.backButton}
                onPress={() => navigation.goBack()}
                accessibilityRole="button"
                accessibilityLabel="Voltar"
              >
                <Ionicons name="arrow-back" size={22} color={colors.text} />
              </Pressable>
              <Text style={styles.brand}>FitPlus</Text>
            </View>
            <View>
              <Text style={styles.heroTitle} accessibilityRole="header">
                Bora{'\n'}treinar?
              </Text>
              <Text style={styles.heroText}>{subtitle}</Text>
            </View>
          </SafeAreaView>

          <View style={styles.form}>
            <View>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                style={styles.input}
                placeholder="voce@email.com"
                placeholderTextColor={colors.muted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={email}
                onChangeText={setEmail}
                accessibilityLabel="E-mail"
              />
            </View>
            <View>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.passwordBox}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Sua senha"
                  placeholderTextColor={colors.muted}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  accessibilityLabel="Senha"
                />
                <Button
                  title={showPassword ? 'Ocultar' : 'Mostrar'}
                  variant="ghost"
                  onPress={() => setShowPassword((v) => !v)}
                />
              </View>
            </View>

            <View style={styles.row}>
              <Pressable
                style={styles.check}
                onPress={() => setKeepConnected((v) => !v)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: keepConnected }}
              >
                <View style={[styles.checkBox, keepConnected && styles.checkBoxOn]}>
                  {keepConnected ? <Ionicons name="checkmark" size={14} color={colors.onPrimary} /> : null}
                </View>
                <Text style={styles.checkText}>Manter conectado</Text>
              </Pressable>
              <Pressable
                hitSlop={8}
                accessibilityRole="button"
                onPress={() => Alert.alert('Esqueci a senha', 'Peça ao seu professor para redefinir sua senha.')}
              >
                <Text style={styles.linkText}>Esqueci a senha</Text>
              </Pressable>
            </View>

            <Button title="Entrar" variant="primary" height={58} textStyle={{ fontSize: 18 }} onPress={handleLogin} />

            <Muted style={styles.footerText}>
              {role === 'professor' ? 'Acesso de professor da academia.' : 'Primeiro acesso? Peça o convite ao seu professor.'}
            </Muted>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
