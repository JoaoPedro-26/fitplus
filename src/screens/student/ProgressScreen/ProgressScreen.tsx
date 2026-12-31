import React from 'react';
import { View, Text } from 'react-native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import {
  Screen,
  Card,
  Button,
  Title,
  Heading,
  Muted,
  StatRow,
  InfoLine,
  ProgressBar,
  LineChart,
  SectionTitle,
} from '../../../components/ui';
import { studentProgress as p, br } from '../../../mocks';
import { colors } from '../../../theme';
import { styles } from './ProgressScreen.styles';

const ProgressScreen = () => {
  const navigation = useRootNavigation();
  const totalChange = p.weightKg - p.startWeight;

  return (
    <Screen edges={['top']}>
      <Title accessibilityRole="header">Meu progresso</Title>

      <View style={styles.row}>
        <Card style={styles.flex}>
          <Muted>Peso atual</Muted>
          <Title>{br(p.weightKg)} kg</Title>
          <Text style={styles.good}>{p.weightChangeMonth}</Text>
        </Card>
        <Card style={styles.flex}>
          <Muted>Gordura</Muted>
          <Title>{p.bodyFatPct}%</Title>
          <Text style={styles.good}>{p.bodyFatChangeMonth}</Text>
        </Card>
      </View>

      <Card>
        <Heading>Evolução do peso</Heading>
        <LineChart
          values={p.weightHistory}
          labels={p.weightLabels}
          height={150}
          accessibilityLabel={`Peso foi de ${br(p.startWeight)} para ${br(p.weightKg)} quilos entre ${p.weightLabels[0]} e ${p.weightLabels[p.weightLabels.length - 1]}`}
        />
        <View style={styles.row}>
          <Muted>Inicial {br(p.startWeight)}</Muted>
          <Muted>
            Total {totalChange > 0 ? '+' : ''}
            {br(totalChange)} kg
          </Muted>
          <Muted>Atual {br(p.weightKg)}</Muted>
        </View>
      </Card>

      <Button title="Ver minhas cargas" onPress={() => navigation.navigate('MyLoads')} />

      <Card>
        <Heading>Medidas corporais</Heading>
        {p.measurements.map((m) => (
          <InfoLine key={m.name} label={m.name} value={m.value} />
        ))}
      </Card>

      <Card>
        <Heading>Treinos no mês</Heading>
        <StatRow
          big
          items={[
            { value: String(p.month.workouts), label: 'treinos' },
            { value: `${p.month.hours} h`, label: 'tempo total' },
            { value: String(p.month.streak), label: 'dias seguidos' },
          ]}
        />
      </Card>

      <SectionTitle>Metas</SectionTitle>
      {p.goals.map((g) => (
        <Card key={g.name}>
          <View style={styles.row}>
            <Heading>{g.name}</Heading>
            <Heading>{g.pct}%</Heading>
          </View>
          <ProgressBar pct={g.pct} color={colors.success} height={8} />
          <Muted>{g.detail}</Muted>
        </Card>
      ))}
    </Screen>
  );
};

export default ProgressScreen;
