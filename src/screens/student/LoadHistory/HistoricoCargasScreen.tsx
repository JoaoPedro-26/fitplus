import React, { useState } from 'react';
import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Title, Heading, Muted, BackLink, Segmented, LineChart, SectionTitle } from '../../../components/ui';
import { findExercise, sessionsInPeriod, loadStats, shortDate, formatIsoDate, br, type LoadPeriod } from '../../../mocks';
import { colors } from '../../../theme';
import { styles } from './HistoricoCargasScreen.styles';

const HistoricoCargasScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'LoadHistory'>>();
  const { exerciseId } = route.params;
  const name = findExercise(exerciseId)?.exercise.name ?? 'Exercício';
  const [period, setPeriod] = useState<LoadPeriod>('4w');

  const sessions = sessionsInPeriod(exerciseId, period);
  const stats = loadStats(sessions);

  return (
    <Screen>
      <BackLink label="Voltar" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">{name}</Title>
      <Muted>Histórico de cargas</Muted>

      <Segmented<LoadPeriod>
        value={period}
        onChange={setPeriod}
        options={[
          { value: '4w', label: '4 semanas' },
          { value: '3m', label: '3 meses' },
          { value: 'all', label: 'Tudo' },
        ]}
      />

      {!stats ? (
        <Card>
          <Heading>Ainda sem registros</Heading>
          <Muted>As cargas aparecem aqui depois que você treinar este exercício.</Muted>
        </Card>
      ) : (
        <>
          <View style={styles.row}>
            <Card style={styles.flex}>
              <Muted>Atual</Muted>
              <Title>{br(stats.current)} kg</Title>
            </Card>
            <Card style={styles.flex}>
              <Muted>Inicial</Muted>
              <Title>{br(stats.initial)} kg</Title>
            </Card>
            <Card style={styles.flex}>
              <Muted>Ganho</Muted>
              <Title style={{ color: stats.gain >= 0 ? colors.success : colors.danger }}>
                {stats.gain >= 0 ? '+' : ''}
                {br(stats.gain)}
              </Title>
            </Card>
          </View>

          <Card>
            <Heading>Maior carga por sessão</Heading>
            {sessions.length > 1 ? (
              <LineChart
                values={sessions.map((s) => s.maxKg)}
                labels={sessions.map((s) => shortDate(s.date))}
                showValues
                height={170}
                accessibilityLabel={`Carga foi de ${br(stats.initial)} para ${br(stats.current)} quilos no período`}
              />
            ) : (
              <Muted>Só uma sessão neste período. Escolha um período maior para ver a evolução.</Muted>
            )}
          </Card>

          <SectionTitle>Sessões</SectionTitle>
          {[...sessions].reverse().map((s) => (
            <Card key={s.date} row>
              <View style={styles.flex}>
                <Heading>{formatIsoDate(s.date)}</Heading>
                <Muted>{s.reps}</Muted>
              </View>
              <Heading>{br(s.maxKg)} kg</Heading>
            </Card>
          ))}
        </>
      )}
    </Screen>
  );
};

export default HistoricoCargasScreen;
