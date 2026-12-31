import { StyleSheet } from 'react-native';
import { colors, radius } from '../../../theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  flex: { flex: 1 },
  video: {
    height: 380,
    backgroundColor: colors.video,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
});
