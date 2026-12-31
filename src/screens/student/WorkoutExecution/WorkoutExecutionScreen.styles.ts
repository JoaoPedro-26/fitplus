import { StyleSheet } from 'react-native';
import { colors, font, radius } from '../../../theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  flex: { flex: 1 },
  center: { textAlign: 'center' },

  methodName: { color: colors.primarySoft, flex: 1 },
  methodHow: { fontSize: font.small, lineHeight: 20 },

  // Tabela de séries: Série | Fazer | Kg | Status
  grid: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, borderRadius: 10, paddingHorizontal: 4 },
  gridCurrent: { backgroundColor: colors.cardHigh },
  colSet: { width: 58 },
  colDo: { flex: 1 },
  colKg: { width: 70 },
  colStatus: { width: 62, alignItems: 'center', justifyContent: 'center' },
  setLabel: { color: colors.text, fontSize: font.heading, fontWeight: '700' },
  doText: { color: colors.text, fontSize: font.small },
  kgBox: {
    height: 42,
    borderRadius: 10,
    backgroundColor: colors.cardHigh,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  kgBoxCurrent: { borderWidth: 1, borderColor: colors.primary, backgroundColor: colors.card },
  kgText: { color: colors.text, fontSize: font.heading },
  statusText: { fontWeight: '700', textAlign: 'center', fontSize: font.body },

  // Botão grande de concluir
  cta: {
    minHeight: 60,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    gap: 2,
  },
  ctaTitle: { color: colors.onPrimary, fontSize: font.body + 1, fontWeight: '700' },
  ctaSub: { color: colors.onPrimary, fontSize: 13, fontWeight: '500' },

  // Cronômetro de descanso no lugar do botão
  restCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    padding: 14,
    gap: 10,
  },
  restTime: { color: colors.text, fontSize: 46, fontWeight: '700', lineHeight: 50, fontVariant: ['tabular-nums'] },
});
