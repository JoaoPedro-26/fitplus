import React, { useState } from 'react';
import { View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../types/navigation';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { Screen, Card, Button, Title, Heading, Body, Muted, BackLink, Segmented } from '../../../components/ui';
import { studentDiet, dietDoneToday } from '../../../mocks';
import { styles } from './RefeicaoScreen.styles';

type Option = 'A' | 'B' | 'C';

const RefeicaoScreen = () => {
  const navigation = useRootNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'DietMeal'>>();
  const { mealIndex } = route.params;
  const meal = studentDiet.meals[mealIndex] ?? studentDiet.meals[0];
  const [option, setOption] = useState<Option>(dietDoneToday[mealIndex] ?? 'A');
  const [doneWith, setDoneWith] = useState<Option | undefined>(dietDoneToday[mealIndex]);

  const foods = meal.options[option];
  const total = foods.reduce((sum, f) => sum + f.kcal, 0);
  const isDone = doneWith === option;

  const toggleDone = () => {
    if (isDone) {
      delete dietDoneToday[mealIndex];
      setDoneWith(undefined);
    } else {
      dietDoneToday[mealIndex] = option;
      setDoneWith(option);
    }
  };

  return (
    <Screen
      footer={
        <Button
          title={isDone ? 'Feita. Desmarcar' : 'Marcar como feita'}
          variant={isDone ? 'secondary' : 'primary'}
          onPress={toggleDone}
        />
      }
    >
      <BackLink label="Minha dieta" onPress={() => navigation.goBack()} />
      <Title accessibilityRole="header">{meal.name}</Title>
      <Muted>{meal.time}. Escolha uma das três opções.</Muted>

      <Segmented<Option>
        value={option}
        onChange={setOption}
        options={[
          { value: 'A', label: 'Opção A' },
          { value: 'B', label: 'Opção B' },
          { value: 'C', label: 'Opção C' },
        ]}
      />

      {foods.map((f) => (
        <Card key={f.name} row>
          <View style={styles.flex}>
            <Heading>{f.name}</Heading>
            <Muted>{f.qty}</Muted>
          </View>
          <Body>{f.kcal} kcal</Body>
        </Card>
      ))}

      <View style={styles.total}>
        <Heading>Total da opção {option}</Heading>
        <Heading>{total} kcal</Heading>
      </View>
    </Screen>
  );
};

export default RefeicaoScreen;
