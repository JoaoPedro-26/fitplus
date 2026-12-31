import React from 'react';
import { View, Text } from 'react-native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Title, Heading, Muted, BackLink } from '../../../components/ui';
import { findExercise, myLoadsOrder, sessionsInPeriod, loadStats, br } from '../../../mocks';
import { styles } from './MinhasCargasScreen.styles';

const MinhasCargasScreen = () => {
  const navigation = useRootNavigation();
  const items = myLoadsOrder
    .map((id) => {
      const st = loadStats(sessionsInPeriod(id, 'all'));
      const ex = findExercise(id)?.exercise;
      return ex && st ? { id, name: ex.name, current: st.current, gain: st.gain } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <Screen>
      <BackLink label="Progresso" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">Minhas cargas</Title>
      <Muted>Toque em um exercício para ver o histórico.</Muted>
      {items.map((it) => (
        <Card
          key={it.id}
          row
          onPress={() => navigation.navigate('LoadHistory', { exerciseId: it.id })}
          accessibilityLabel={`${it.name}, última carga ${br(it.current)} quilos, ganho de ${br(it.gain)} quilos`}
        >
          <View style={styles.flex}>
            <Heading>{it.name}</Heading>
            <Muted>Última: {br(it.current)} kg</Muted>
          </View>
          <Text style={styles.gain}>
            {it.gain >= 0 ? '+' : ''}
            {br(it.gain)} kg
          </Text>
        </Card>
      ))}
    </Screen>
  );
};

export default MinhasCargasScreen;
