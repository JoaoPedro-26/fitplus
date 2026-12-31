import React from 'react';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Title, Heading, Body, BackLink } from '../../../components/ui';
import { studentDiet } from '../../../mocks';

const ObservacoesDietaScreen = () => {
  const navigation = useRootNavigation();

  return (
    <Screen>
      <BackLink label="Minha dieta" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">Observações e dicas</Title>
      <Card>
        <Heading>Observações importantes</Heading>
        {studentDiet.notes.map((n) => (
          <Body key={n}>{n}</Body>
        ))}
      </Card>
      <Card>
        <Heading>Dicas</Heading>
        {studentDiet.tips.map((t) => (
          <Body key={t}>{t}</Body>
        ))}
      </Card>
    </Screen>
  );
};

export default ObservacoesDietaScreen;
