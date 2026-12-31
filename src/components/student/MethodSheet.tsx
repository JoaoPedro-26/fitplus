import React from 'react';
import { Modal, View, Pressable, Text, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Title, Body, Muted } from '../ui';
import { methodInfo, type TrainingMethod } from '../../mocks';
import { colors, radius, font } from '../../theme';

interface MethodSheetProps {
  method: TrainingMethod | null;
  onClose: () => void;
  onVideo?: (method: TrainingMethod) => void;
}

/** Painel que sobe de baixo explicando um método de treino. */
export const MethodSheet = ({ method, onClose, onVideo }: MethodSheetProps) => {
  const insets = useSafeAreaInsets();
  const info = method ? methodInfo[method] : null;

  return (
    <Modal visible={!!method} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose} accessibilityLabel="Fechar explicação" />
      {info && method ? (
        <View style={[s.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <ScrollView contentContainerStyle={s.content} bounces={false}>
            <Title accessibilityRole="header">{info.name}</Title>
            <Body>{info.how}</Body>
            {info.steps.map((step, i) => (
              <View key={step} style={s.step}>
                <Text style={s.stepNum}>{i + 1}</Text>
                <Text style={s.stepText}>{step}</Text>
              </View>
            ))}
            <Muted>Se sentir dor, pare e fale com seu professor.</Muted>
            {onVideo ? <Button title="Ver vídeo do método" onPress={() => onVideo(method)} /> : null}
            <Button title="Entendi" variant="primary" onPress={onClose} />
          </ScrollView>
        </View>
      ) : null}
    </Modal>
  );
};

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: colors.overlay },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    maxHeight: '85%',
  },
  content: { paddingHorizontal: 20, paddingTop: 24, gap: 14 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.cardHigh, borderRadius: radius.md, padding: 12 },
  stepNum: { color: colors.primarySoft, fontSize: font.heading, fontWeight: '700', width: 20 },
  stepText: { color: colors.text, fontSize: font.body, flex: 1 },
});

export default MethodSheet;
