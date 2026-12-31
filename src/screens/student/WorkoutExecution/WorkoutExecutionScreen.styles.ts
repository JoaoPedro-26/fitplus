import { StyleSheet } from 'react-native';
import { colors, font, radius } from '../../../theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  flex: { flex: 1 },
  center: { textAlign: 'center' },

  methodName: { color: colors.primarySoft, flex: 1 },
  methodHow: { fontSize: font.small, lineHeight: 20 },

  // Tabela de séries: Série | Fazer | Kg | Feita
  grid: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, borderRadius: radius.md },
  gridCurrent: { backgroundColor: 'rgba(255,107,44,0.08)' },
  colSet: { width: 62 },
  colDo: { flex: 1 },
  colKg: { width: 74 },
  colOk: { width: 46 },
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
  kgBoxCurrent: { borderWidth: 1, borderColor: colors.primary },
  kgText: { color: colors.text, fontSize: font.heading },
  okBox: { height: 42, borderRadius: 12, backgroundColor: colors.cardHigh, alignItems: 'center', justifyContent: 'center' },
  okText: { color: colors.onPrimary, fontWeight: '700', fontSize: font.heading },

  // Descanso
  ringWrap: { alignSelf: 'center', width: 240, height: 240, marginTop: 40, marginBottom: 20, alignItems: 'center', justifyContent: 'center' },
  ringSvg: { position: 'absolute' },
  ringTime: { color: colors.text, fontSize: 60, fontWeight: '700', fontVariant: ['tabular-nums'] },
});
