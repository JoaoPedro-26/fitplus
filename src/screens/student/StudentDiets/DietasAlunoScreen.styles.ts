import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export const styles = StyleSheet.create({
  flex: { flex: 1 },
  macros: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  macro: { color: colors.text, fontSize: 14 },
  meal: { paddingVertical: 12 },
  done: { color: colors.success, fontSize: 14 },
});
