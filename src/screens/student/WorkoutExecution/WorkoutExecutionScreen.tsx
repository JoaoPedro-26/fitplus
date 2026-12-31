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
import { RestCard, type RestInfo } from './RestCard';
import { styles } from './WorkoutExecutionScreen.styles';

const isNumbered = (l: StudentSetLine) => /^\d+$/.test(l.label);
/** "série 2" para linhas numéricas; "Drop 1", "2A" ficam como estão. */
const lineName = (l: StudentSetLine) => (isNumbered(l) ? `série ${l.label}` : l.label);
/** "a série 3" / "o Drop 1" */
const lineWithArticle = (l: StudentSetLine) => `${isNumbered(l) ? 'a' : 'o'} ${lineName(l)}`;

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
  /** Descanso em andamento (vale para o treino todo, mesmo trocando de exercício) */
  const [rest, setRest] = useState<(RestInfo & { key: number }) | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const exercise: StudentExercise = exercises[index];
  const doneLines = done[exercise.id] ?? [];
  const nextLine = exercise.lines.findIndex((_, i) => !doneLines[i]);
  const allDone = nextLine === -1;
  const isLast = index === exercises.length - 1;
  const info = methodInfo[exercise.method];
  /** Próxima linha pendente depois da atual */
  const following = allDone ? -1 : exercise.lines.findIndex((_, i) => i > nextLine && !doneLines[i]);

  const totalDoneSets = useMemo(
    () => Object.values(done).reduce((sum, arr) => sum + arr.filter(Boolean).length, 0),
    [done],
  );

  const kgFor = (ex: StudentExercise, i: number) => kg[`${ex.id}:${i}`] ?? ex.lines[i].kg;

  const finishWorkout = () => {
    const minutes = Math.max(1, Math.round((Date.now() - startedAt.current) / 60000));
    navigation.replace('WorkoutDone', { workoutId: workout.id, minutes, sets: totalDoneSets });
  };

  const goTo = (i: number) => setIndex(Math.max(0, Math.min(exercises.length - 1, i)));

  /** Conclui a linha atual e, se ela tiver descanso, liga o cronômetro com o tempo do exercício. */
  const completeNext = () => {
    if (allDone) {
      if (isLast) finishWorkout();
      else goTo(index + 1);
      return;
    }
    const line = exercise.lines[nextLine];
    setDone((prev) => {
      const arr = [...(prev[exercise.id] ?? [])];
      arr[nextLine] = true;
      return { ...prev, [exercise.id]: arr };
    });
    if (line.restAfter <= 0) return; // drop set e primeira metade do bi-set: segue direto

    let hint: string;
    if (following !== -1) hint = `Vibra ao acabar e libera ${lineWithArticle(exercise.lines[following])}.`;
    else if (!isLast) hint = `Vibra ao acabar. A seguir: ${exercises[index + 1].name}.`;
    else hint = 'Vibra ao acabar. Depois, finalize o treino.';
    setRest({ seconds: line.restAfter, hint, key: Date.now() });
  };

  const endRest = useCallback(() => setRest(null), []);

  const confirmExit = () =>
    Alert.alert('Sair do treino?', 'As séries marcadas neste treino não serão salvas.', [
      { text: 'Continuar treinando', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => navigation.goBack() },
    ]);

  // Texto do botão grande e o que acontece depois de tocar.
  let ctaTitle: string;
  let ctaSub: string;
  if (allDone) {
    ctaTitle = isLast ? 'Finalizar treino' : 'Próximo exercício';
    ctaSub = isLast ? `${totalDoneSets} séries feitas` : exercises[index + 1].name;
  } else {
    const line = exercise.lines[nextLine];
    ctaTitle = `✓ Concluir ${lineName(line)}`;
    if (line.restAfter > 0) ctaSub = `inicia o descanso de ${line.restAfter} s`;
    else if (following !== -1) ctaSub = `sem descanso, vá para ${lineWithArticle(exercise.lines[following])}`;
    else ctaSub = 'sem descanso';
  }

  return (
    <Screen
      footer={
        <>
          {rest ? (
            <RestCard key={rest.key} info={rest} onFinish={endRest} />
          ) : (
            <Pressable
              onPress={completeNext}
              accessibilityRole="button"
              accessibilityLabel={`${ctaTitle.replace('✓ ', '')}, ${ctaSub}`}
              style={({ pressed }) => [styles.cta, pressed && { opacity: 0.8 }]}
            >
              <Text style={styles.ctaTitle}>{ctaTitle}</Text>
              <Text style={styles.ctaSub}>{ctaSub}</Text>
            </Pressable>
          )}
          <View style={styles.row}>
            <Button title="Anterior" style={styles.flex} onPress={() => goTo(index - 1)} disabled={index === 0} />
            <Button title="Próximo" style={styles.flex} onPress={() => goTo(index + 1)} disabled={isLast} />
          </View>
        </>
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
        {/* Durante o descanso a explicação some para caber o cronômetro. */}
        {rest ? null : <Body style={styles.methodHow}>{info.how}</Body>}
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
          <Muted style={[styles.colStatus, styles.center]}>Status</Muted>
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
              <View
                style={styles.colStatus}
                accessible
                accessibilityLabel={isDone ? 'Concluída' : isCurrent ? 'A seguir' : 'Pendente'}
              >
                {isDone ? (
                  <Text style={[styles.statusText, { color: colors.success, fontSize: 20 }]}>✓</Text>
                ) : isCurrent ? (
                  <Text style={[styles.statusText, { color: colors.primarySoft, fontSize: 13 }]}>a seguir</Text>
                ) : (
                  <Text style={[styles.statusText, { color: colors.muted }]}>–</Text>
                )}
              </View>
            </View>
          );
        })}
      </Card>

      <Muted>{exercise.note}</Muted>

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
