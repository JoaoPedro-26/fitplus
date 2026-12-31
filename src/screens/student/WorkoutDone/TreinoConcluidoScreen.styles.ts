import { StyleSheet } from 'react-native';
import { colors, font } from '../../../theme';

export const styles = StyleSheet.create({
  content: { justifyContent: 'center' },
  title: { color: colors.success, fontSize: font.hero, fontWeight: '800', textAlign: 'center' },
  center: { textAlign: 'center' },
});
