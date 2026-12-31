import React from 'react';
import { Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../../../../types/navigation';
import { Screen, Button, Muted } from '../../../../components/ui';
import { styles } from './RoleSelectionScreen.styles';

const RoleSelectionScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <Screen scroll={false} contentStyle={styles.content}>
      <Text style={styles.logo} accessibilityRole="header">
        Fit<Text style={styles.logoAccent}>Plus</Text>
      </Text>
      <Muted>Como você vai entrar?</Muted>
      <Button
        title="Sou aluno"
        variant="primary"
        height={96}
        textStyle={styles.choiceText}
        onPress={() => navigation.navigate('Login', { role: 'aluno' })}
      />
      <Button
        title="Sou professor"
        height={96}
        textStyle={styles.choiceText}
        onPress={() => navigation.navigate('Login', { role: 'professor' })}
      />
    </Screen>
  );
};

export default RoleSelectionScreen;
