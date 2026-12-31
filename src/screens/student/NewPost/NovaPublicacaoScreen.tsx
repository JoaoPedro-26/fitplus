import React, { useState } from 'react';
import { TextInput, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Muted, BackLink } from '../../../components/ui';
import { turmaInfo, turmaState, studentProfile, newId, homeSummary } from '../../../mocks';
import { colors } from '../../../theme';
import { styles } from './NovaPublicacaoScreen.styles';

const NovaPublicacaoScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'NewPost'>>();
  // Vindo de "Treino concluído", o treino já chega anexado.
  const suggested = route.params?.attachWorkout ?? `${homeSummary.recent[0].name.replace(/^\w: /, '')}, 50 min`;
  const [text, setText] = useState('');
  const [attached, setAttached] = useState(!!route.params?.attachWorkout);

  const canPublish = text.trim().length > 0 || attached;

  const publish = () => {
    turmaState.posts = [
      {
        id: newId('p'),
        author: studentProfile.name,
        when: 'agora',
        text: text.trim() || 'Treino feito!',
        claps: 0,
        clappedByMe: false,
        comments: [],
        workout: attached ? suggested : undefined,
      },
      ...turmaState.posts,
    ];
    navigation.navigate('AlunoTabs', { screen: 'Class' });
  };

  return (
    <Screen footer={<Button title="Publicar na turma" variant="primary" disabled={!canPublish} onPress={publish} />}>
      <BackLink label="Cancelar" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">Nova publicação</Title>
      <Muted>Visível só para a turma do {turmaInfo.teacher}</Muted>

      <TextInput
        style={styles.textarea}
        multiline
        placeholder="Como foi o treino?"
        placeholderTextColor={colors.muted}
        value={text}
        onChangeText={setText}
        maxLength={500}
        accessibilityLabel="Texto da publicação"
      />

      <Button
        title="Adicionar foto"
        onPress={() => Alert.alert('Adicionar foto', 'O envio de fotos ainda está em construção.')}
      />

      <Card>
        <Heading>{attached ? 'Treino anexado' : 'Anexar treino de hoje'}</Heading>
        <Muted>{suggested}</Muted>
        <Button title={attached ? 'Remover' : 'Anexar'} onPress={() => setAttached((v) => !v)} />
      </Card>

      <Card>
        <Heading>Seus dados de saúde são privados</Heading>
        <Muted>Peso, medidas, dieta e condições especiais nunca entram automaticamente.</Muted>
      </Card>
    </Screen>
  );
};

export default NovaPublicacaoScreen;
