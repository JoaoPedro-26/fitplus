import { StyleSheet } from 'react-native';
import { colors, font } from '../../../../theme';

export const styles = StyleSheet.create({
  content: { justifyContent: 'center' },
  logo: { color: colors.text, fontSize: font.display, fontWeight: '800' },
  logoAccent: { color: colors.primary },
  choiceText: { fontSize: font.heading },
});
