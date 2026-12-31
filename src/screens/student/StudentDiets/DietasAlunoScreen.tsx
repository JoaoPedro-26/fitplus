import React, { useCallback, useState } from 'react';
import { View, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Muted, BackLink, SectionTitle } from '../../../components/ui';
import { studentDiet as diet, dietDoneToday } from '../../../mocks';
import { styles } from './DietasAlunoScreen.styles';

const DietasAlunoScreen = () => {
  const navigation = useRootNavigation();
  const [done, setDone] = useState<Record<number, string>>({ ...dietDoneToday });

  // Atualiza as refeições marcadas ao voltar da tela da refeição.
  useFocusEffect(
    useCallback(() => {
      setDone({ ...dietDoneToday });
    }, []),
  );

  return (
    <Screen>
      <BackLink label="Início" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">Minha dieta</Title>

      <Card>
        <Muted>{diet.goal}</Muted>
        <Title>{diet.kcalPerDay} kcal por dia</Title>
        <View style={styles.macros}>
          <Text style={styles.macro}>Proteína {diet.proteinG} g</Text>
          <Text style={styles.macro}>Carbo {diet.carbsG} g</Text>
          <Text style={styles.macro}>Gordura {diet.fatG} g</Text>
        </View>
      </Card>

      <SectionTitle>Refeições do dia</SectionTitle>
      {diet.meals.map((m, i) => (
        <Card
          key={m.name}
          row
          style={styles.meal}
          onPress={() => navigation.navigate('DietMeal', { mealIndex: i })}
          accessibilityLabel={`${m.name}, ${m.time}${done[i] ? ', feita' : ''}`}
        >
          <View style={styles.flex}>
            <Heading>{m.name}</Heading>
            {done[i] ? <Text style={styles.done}>Feita (opção {done[i]})</Text> : <Muted>{m.time}</Muted>}
          </View>
          <Button title="Ver opções" onPress={() => navigation.navigate('DietMeal', { mealIndex: i })} />
        </Card>
      ))}

      <Button title="Observações e dicas" onPress={() => navigation.navigate('DietNotes')} />
    </Screen>
  );
};

export default DietasAlunoScreen;
