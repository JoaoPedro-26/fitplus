import React, { useState } from 'react';
import { View, TextInput, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Heading, Body, Muted, Avatar, BackLink } from '../../../components/ui';
import { turmaState, studentProfile, newId, type ClassPost } from '../../../mocks';
import { colors } from '../../../theme';
import { styles } from './ComentariosScreen.styles';

const ComentariosScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'PostComments'>>();
  const { postId } = route.params;
  const [post, setPost] = useState<ClassPost | undefined>(turmaState.posts.find((p) => p.id === postId));
  const [draft, setDraft] = useState('');

  if (!post) {
    return (
      <Screen>
        <BackLink label="Voltar ao mural" onPress={() => navigation.goBack()} />
        <Muted>Esta publicação não existe mais.</Muted>
      </Screen>
    );
  }

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const updated: ClassPost = {
      ...post,
      comments: [...post.comments, { id: newId('c'), author: studentProfile.name, text }],
    };
    turmaState.posts = turmaState.posts.map((p) => (p.id === post.id ? updated : p));
    setPost(updated);
    setDraft('');
  };

  // Moderação de exemplo: só confirma; não há servidor para receber a denúncia.
  const report = () =>
    Alert.alert('Denunciar publicação?', 'O professor recebe a denúncia e decide o que fazer.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Denunciar', style: 'destructive', onPress: () => Alert.alert('Denúncia enviada', 'Obrigado por avisar.') },
    ]);

  const block = () =>
    Alert.alert(`Bloquear ${post.author}?`, 'Você deixa de ver as publicações e comentários dessa pessoa.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Bloquear',
        style: 'destructive',
        onPress: () => {
          turmaState.posts = turmaState.posts.filter((p) => p.author !== post.author);
          navigation.goBack();
        },
      },
    ]);

  const isMine = post.author === studentProfile.name;

  return (
    <Screen
      footer={
        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder="Escreva um comentário"
            placeholderTextColor={colors.muted}
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={send}
            returnKeyType="send"
            maxLength={300}
            accessibilityLabel="Escreva um comentário"
          />
          <Button title="Enviar" variant="primary" disabled={!draft.trim()} onPress={send} />
        </View>
      }
    >
      <BackLink label="Voltar ao mural" onPress={() => navigation.goBack()} />

      <Card>
        <View style={styles.who}>
          <Avatar name={post.author} />
          <Heading>{post.author}</Heading>
        </View>
        <Body>{post.text}</Body>
        {post.workout ? <Muted>Treino anexado: {post.workout}</Muted> : null}
      </Card>

      {post.comments.length === 0 ? <Muted>Ainda sem comentários. Seja o primeiro.</Muted> : null}
      {post.comments.map((c) => (
        <View key={c.id} style={styles.comment}>
          <Avatar name={c.author} />
          <Card style={styles.flex}>
            <Heading>{c.author}</Heading>
            <Body>{c.text}</Body>
          </Card>
        </View>
      ))}

      {!isMine ? (
        <View style={styles.row}>
          <Button title="Denunciar" onPress={report} />
          <Button title="Bloquear aluno" onPress={block} />
        </View>
      ) : null}
    </Screen>
  );
};

export default ComentariosScreen;
