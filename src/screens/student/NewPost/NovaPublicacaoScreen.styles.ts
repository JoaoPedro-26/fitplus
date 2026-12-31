import { StyleSheet } from 'react-native';
import { colors, radius } from '../../../theme';

export const styles = StyleSheet.create({
  textarea: {
    height: 110,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    color: colors.text,
    padding: 14,
    fontSize: 16,
    textAlignVertical: 'top',
  },
});
