import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Body, Muted, Avatar, Segmented, ProgressBar } from '../../../components/ui';
import { turmaInfo, turmaState, challenge, type ClassPost } from '../../../mocks';
import { colors } from '../../../theme';
import { styles } from './TurmaScreen.styles';

type Tab = 'mural' | 'desafios';

const TurmaScreen = () => {
  const navigation = useRootNavigation();
  const [tab, setTab] = useState<Tab>('mural');
  const [posts, setPosts] = useState<ClassPost[]>(turmaState.posts);
  const [going, setGoing] = useState(turmaState.goingToEvent);
  const [joined, setJoined] = useState(turmaState.joinedChallenge);

  // Relê os dados em memória ao voltar (nova publicação, comentários, desafio).
  useFocusEffect(
    useCallback(() => {
      setPosts([...turmaState.posts]);
      setJoined(turmaState.joinedChallenge);
    }, []),
  );

  const toggleClap = (id: string) => {
    turmaState.posts = turmaState.posts.map((p) =>
      p.id === id ? { ...p, clappedByMe: !p.clappedByMe, claps: p.claps + (p.clappedByMe ? -1 : 1) } : p,
    );
    setPosts(turmaState.posts);
  };

  const toggleGoing = () => {
    turmaState.goingToEvent = !going;
    setGoing(!going);
  };

  return (
    <Screen edges={['top']}>
      <View style={styles.header}>
        <View style={styles.flex}>
          <Title accessibilityRole="header">Turma</Title>
          <Muted>
            {turmaInfo.teacher}, {turmaInfo.students} alunos
          </Muted>
        </View>
        <Button title="Publicar" variant="primary" onPress={() => navigation.navigate('NewPost')} />
      </View>

      <Segmented<Tab>
        quiet
        value={tab}
        onChange={setTab}
        options={[
          { value: 'mural', label: 'Mural' },
          { value: 'desafios', label: 'Desafios' },
        ]}
      />

      {tab === 'mural' ? (
        <>
          <Card tone="outline">
            <Muted>Aviso do professor</Muted>
            <Body>{turmaInfo.notice}</Body>
            <Button
              title={going ? 'Presença confirmada' : 'Eu vou'}
              variant={going ? 'primary' : 'secondary'}
              onPress={toggleGoing}
            />
          </Card>

          {posts.map((p) => (
            <Card key={p.id}>
              <View style={styles.who}>
                <Avatar name={p.author} />
                <View style={styles.flex}>
                  <Heading>{p.author}</Heading>
                  <Muted>{p.when}</Muted>
                </View>
              </View>
              <Body>{p.text}</Body>
              {p.workout ? <Muted>Treino anexado: {p.workout}</Muted> : null}
              <View style={styles.row}>
                <Button
                  title={`Aplaudir ${p.claps}`}
                  style={styles.flex}
                  textStyle={p.clappedByMe ? { color: colors.primarySoft } : undefined}
                  accessibilityLabel={p.clappedByMe ? `Retirar aplauso, ${p.claps} aplausos` : `Aplaudir, ${p.claps} aplausos`}
                  onPress={() => toggleClap(p.id)}
                />
                <Button
                  title={`Comentar ${p.comments.length}`}
                  style={styles.flex}
                  onPress={() => navigation.navigate('PostComments', { postId: p.id })}
                />
              </View>
            </Card>
          ))}
        </>
      ) : (
        <Card onPress={() => navigation.navigate('Challenge')} accessibilityLabel={`Abrir ${challenge.title}`}>
          <Heading>{challenge.title}</Heading>
          <Muted>{challenge.description}</Muted>
          <ProgressBar pct={(challenge.done / challenge.goal) * 100} color={colors.success} />
          <Muted>
            {joined ? 'Você está participando. ' : ''}
            {challenge.startsAt}
          </Muted>
          <Button title="Ver desafio" variant="primary" onPress={() => navigation.navigate('Challenge')} />
        </Card>
      )}
    </Screen>
  );
};

export default TurmaScreen;
