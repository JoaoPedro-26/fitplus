import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Body, Muted, ProgressBar } from '../../../components/ui';
import { MethodSheet } from '../../../components/student/MethodSheet';
import { findWorkout, methodInfo, type StudentExercise, type StudentSetLine } from '../../../mocks';
import { colors } from '../../../theme';
import { RestView, type RestInfo } from './RestView';
import { styles } from './WorkoutExecutionScreen.styles';

/** "série 2" para linhas numéricas; "Drop 1", "2A" ficam como estão. */
const lineName = (l: StudentSetLine) => (/^\d+$/.test(l.label) ? `série ${l.label}` : l.label);
const lineNameCap = (l: StudentSetLine) => {
  const n = lineName(l);
  return n.charAt(0).toUpperCase() + n.slice(1);
};
const kgText = (kg: string) => (kg === 'corpo' ? 'peso do corpo' : `${kg} kg`);

const WorkoutExecutionScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'WorkoutExecution'>>();
  const workout = findWorkout(route.params?.workoutId ?? 'A');
  const exercises = workout.exercises;

  const startedAt = useRef(Date.now());
  const [index, setIndex] = useState(0);
  /** Linhas feitas: done[exerciseId][linha] */
  const [done, setDone] = useState<Record<string, boolean[]>>({});
  /** Carga digitada: kg["exerciseId:linha"] */
  const [kg, setKg] = useState<Record<string, string>>({});
  const [rest, setRest] = useState<RestInfo | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const exercise: StudentExercise = exercises[index];
  const doneLines = done[exercise.id] ?? [];
  const nextLine = exercise.lines.findIndex((_, i) => !doneLines[i]);
  const allDone = nextLine === -1;
  const isLast = index === exercises.length - 1;
  const info = methodInfo[exercise.method];

  const totalDoneSets = useMemo(
    () => Object.values(done).reduce((sum, arr) => sum + arr.filter(Boolean).length, 0),
    [done],
  );

  const kgFor = (ex: StudentExercise, i: number) => kg[`${ex.id}:${i}`] ?? ex.lines[i].kg;

  const setLineDone = (exId: string, i: number, value: boolean) =>
    setDone((prev) => {
      const arr = [...(prev[exId] ?? [])];
      arr[i] = value;
      return { ...prev, [exId]: arr };
    });

  const finishWorkout = () => {
    const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000));
    navigation.replace('WorkoutDone', { workoutId: workout.id, minutes, sets: totalDoneSets });
  };

  const goTo = (i: number) => {
    setRest(null);
    setIndex(Math.max(0, Math.min(exercises.length - 1, i)));
  };

  /** Conclui a próxima linha e, se houver, abre o descanso com o tempo definido no exercício. */
  const completeNext = () => {
    if (allDone) {
      if (isLast) finishWorkout();
      else goTo(index + 1);
      return;
    }
    const line = exercise.lines[nextLine];
    setLineDone(exercise.id, nextLine, true);
    if (line.restAfter <= 0) return;

    // O que vem depois: próxima linha deste exercício ou o próximo exercício.
    const following = exercise.lines.findIndex((_, i) => i > nextLine && !doneLines[i]);
    let nextTitle: string;
    let nextText: string;
    if (following !== -1) {
      const n = exercise.lines[following];
      nextTitle = `A seguir: ${lineName(n)}`;
      nextText = `${n.target} com ${kgText(kgFor(exercise, following))}`;
    } else if (!isLast) {
      const nx = exercises[index + 1];
      nextTitle = `A seguir: ${nx.name}`;
      nextText = `${methodInfo[nx.method].name}, ${nx.summary}`;
    } else {
      nextTitle = 'Última série feita';
      nextText = 'Depois do descanso, finalize o treino.';
    }
    setRest({
      seconds: line.restAfter,
      doneLabel: `${exercise.name}, ${lineName(line)} concluída`,
      nextTitle,
      nextText,
    });
  };

  const endRest = useCallback(() => {
    setRest(null);
  }, []);

  const confirmExit = () =>
    Alert.alert('Sair do treino?', 'As séries marcadas neste treino não serão salvas.', [
      { text: 'Continuar treinando', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => navigation.goBack() },
    ]);

  if (rest) return <RestView info={rest} onFinish={endRest} />;

  const actionTitle = allDone
    ? isLast
      ? 'Finalizar treino'
      : 'Próximo exercício'
    : `Concluir ${lineName(exercise.lines[nextLine])}`;

  return (
    <Screen
      footer={
        <View style={styles.row}>
          <Button title="Anterior" onPress={() => goTo(index - 1)} disabled={index === 0} />
          <Button title={actionTitle} variant="primary" style={styles.flex} onPress={completeNext} />
          <Button title="Próximo" onPress={() => goTo(index + 1)} disabled={isLast} />
        </View>
      }
    >
      <View style={styles.row}>
        <Pressable onPress={confirmExit} hitSlop={10} accessibilityRole="button">
          <Muted>Sair do treino</Muted>
        </Pressable>
        <Muted>
          Exercício {index + 1} de {exercises.length}
        </Muted>
      </View>
      <ProgressBar pct={((index + 1) / exercises.length) * 100} />

      <Title accessibilityRole="header">{exercise.name}</Title>

      <Card tone="outline">
        <View style={styles.row}>
          <Heading style={styles.methodName}>{info.name}</Heading>
          <Button title="O que é?" accessibilityLabel={`O que é ${info.name}?`} onPress={() => setSheetOpen(true)} />
        </View>
        <Body style={styles.methodHow}>{info.how}</Body>
      </Card>

      <View style={styles.row}>
        <Button
          title="Ver vídeo"
          style={styles.flex}
          onPress={() => navigation.navigate('ExerciseVideo', { title: exercise.name, tip: exercise.videoTip })}
        />
        <Button
          title="Histórico de cargas"
          style={styles.flex}
          onPress={() => navigation.navigate('LoadHistory', { exerciseId: exercise.id })}
        />
      </View>

      <Card>
        <View style={styles.grid}>
          <Muted style={styles.colSet}>Série</Muted>
          <Muted style={styles.colDo}>Fazer</Muted>
          <Muted style={styles.colKg}>Kg</Muted>
          <Muted style={styles.colOk}>Feita</Muted>
        </View>
        {exercise.lines.map((line, i) => {
          const isDone = !!doneLines[i];
          const isCurrent = i === nextLine;
          const bodyweight = line.kg === 'corpo';
          return (
            <View key={`${exercise.id}-${line.label}`} style={[styles.grid, isCurrent && styles.gridCurrent]}>
              <Text style={[styles.colSet, styles.setLabel]}>{line.label}</Text>
              <Text style={[styles.colDo, styles.doText]}>{line.target}</Text>
              {bodyweight ? (
                <View style={[styles.colKg, styles.kgBox]}>
                  <Text style={styles.kgText}>corpo</Text>
                </View>
              ) : (
                <TextInput
                  style={[styles.colKg, styles.kgBox, styles.kgText, isCurrent && styles.kgBoxCurrent]}
                  value={kgFor(exercise, i)}
                  onChangeText={(t) => setKg((p) => ({ ...p, [`${exercise.id}:${i}`]: t.replace(/[^0-9.,]/g, '') }))}
                  keyboardType="decimal-pad"
                  selectTextOnFocus
                  accessibilityLabel={`Carga da ${lineName(line)}, em quilos`}
                />
              )}
              <Pressable
                style={[styles.colOk, styles.okBox, isDone && { backgroundColor: colors.success }]}
                onPress={() => setLineDone(exercise.id, i, !isDone)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isDone }}
                accessibilityLabel={`${lineNameCap(line)} feita`}
              >
                <Text style={styles.okText}>{isDone ? '✓' : ''}</Text>
              </Pressable>
            </View>
          );
        })}
      </Card>

      <Muted>{exercise.note}</Muted>
      <Muted>Descanso entre séries: {exercise.restSeconds} s</Muted>

      <MethodSheet
        method={sheetOpen ? exercise.method : null}
        onClose={() => setSheetOpen(false)}
        onVideo={(m) => {
          setSheetOpen(false);
          navigation.navigate('ExerciseVideo', { title: methodInfo[m].name, tip: methodInfo[m].example });
        }}
      />
    </Screen>
  );
};

export default WorkoutExecutionScreen;
