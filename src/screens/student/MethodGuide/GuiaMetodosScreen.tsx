import React, { useState } from 'react';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Title, Heading, Body, Muted, BackLink } from '../../../components/ui';
import { MethodSheet } from '../../../components/student/MethodSheet';
import { methodInfo, methodOrder, type TrainingMethod } from '../../../mocks';
import { colors } from '../../../theme';

const GuiaMetodosScreen = () => {
  const navigation = useRootNavigation();
  const [open, setOpen] = useState<TrainingMethod | null>(null);

  return (
    <Screen>
      <BackLink onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">Métodos de treino</Title>
      <Muted>Toque em um método para ver o passo a passo e o vídeo.</Muted>
      {methodOrder.map((m) => (
        <Card key={m} onPress={() => setOpen(m)} accessibilityLabel={`${methodInfo[m].name}. ${methodInfo[m].short}`}>
          <Heading style={{ color: colors.primarySoft }}>{methodInfo[m].name}</Heading>
          <Body style={{ fontSize: 14 }}>{methodInfo[m].short}</Body>
          <Muted>{methodInfo[m].example}</Muted>
        </Card>
      ))}
      <MethodSheet
        method={open}
        onClose={() => setOpen(null)}
        onVideo={(m) => {
          setOpen(null);
          navigation.navigate('ExerciseVideo', { title: methodInfo[m].name, tip: methodInfo[m].example });
        }}
      />
    </Screen>
  );
};

export default GuiaMetodosScreen;
