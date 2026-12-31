import React from 'react';
import { View, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { colors, radius } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  /** 'default' = cinza; 'highlight' = fundo laranja; 'outline' = borda laranja */
  tone?: 'default' | 'highlight' | 'outline';
  /** Itens lado a lado, espaçados */
  row?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export const Card = ({ children, tone = 'default', row, onPress, style, accessibilityLabel }: CardProps) => {
  const cardStyle = [s.card, tone === 'highlight' && s.highlight, tone === 'outline' && s.outline, row && s.row, style];
  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        style={({ pressed }) => [cardStyle, pressed && { opacity: 0.8 }]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={cardStyle}>{children}</View>;
};

const s = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 8,
  },
  highlight: { backgroundColor: colors.primary, padding: 20, gap: 10 },
  outline: { borderWidth: 1, borderColor: colors.primary },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});

export default Card;
