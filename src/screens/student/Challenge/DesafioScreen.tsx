import React, { useState } from 'react';
import { View } from 'react-native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Muted, Avatar, BackLink, ProgressBar, SectionTitle } from '../../../components/ui';
import { challenge, turmaState, studentProfile } from '../../../mocks';
import { colors } from '../../../theme';
import { styles } from './DesafioScreen.styles';

const DesafioScreen = () => {
  const navigation = useRootNavigation();
  const [joined, setJoined] = useState(turmaState.joinedChallenge);

  const toggle = () => {
    turmaState.joinedChallenge = !joined;
    setJoined(!joined);
  };

  const people = joined ? [studentProfile.name, ...challenge.participants] : challenge.participants;

  return (
    <Screen>
      <BackLink label="Desafios" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">{challenge.title}</Title>
      <Muted>{challenge.description}</Muted>

      <Card>
        <View style={styles.row}>
          <Heading>Seu progresso</Heading>
          <Heading>
            {challenge.done} de {challenge.goal}
          </Heading>
        </View>
        <ProgressBar pct={(challenge.done / challenge.goal) * 100} color={colors.success} />
        <Muted>{challenge.startsAt}</Muted>
        <Button
          title={joined ? 'Sair do desafio' : 'Participar'}
          variant={joined ? 'secondary' : 'primary'}
          onPress={toggle}
        />
      </Card>

      <SectionTitle>Quem já vai participar</SectionTitle>
      {people.map((n) => (
        <Card key={n} row>
          <View style={styles.who}>
            <Avatar name={n} />
            <Heading>{n === studentProfile.name ? `${n} (você)` : n}</Heading>
          </View>
          <Muted>inscrito</Muted>
        </Card>
      ))}
    </Screen>
  );
};

export default DesafioScreen;
