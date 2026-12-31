import { StyleSheet } from 'react-native';
import { colors, font } from '../../../theme';

export const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  flex: { flex: 1 },
  onPrimary: { color: colors.onPrimary, fontSize: font.body },
});
