import React from 'react';
import { Pressable, Text, StyleSheet, StyleProp, ViewStyle, TextStyle, View } from 'react-native';
import { colors, font, radius } from '../../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'ghost' | 'danger';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  /** Alinha o texto à esquerda (itens de menu) */
  align?: 'center' | 'left';
  /** Altura mínima; padrão 46 */
  height?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  left?: React.ReactNode;
  right?: React.ReactNode;
  accessibilityLabel?: string;
}

const bg: Record<ButtonVariant, string> = {
  primary: colors.primary,
  secondary: colors.cardHigh,
  dark: colors.onPrimary,
  ghost: 'transparent',
  danger: 'transparent',
};

const fg: Record<ButtonVariant, string> = {
  primary: colors.onPrimary,
  secondary: colors.text,
  dark: colors.text,
  ghost: colors.primarySoft,
  danger: colors.danger,
};

export const Button = ({
  title,
  onPress,
  variant = 'secondary',
  align = 'center',
  height = 46,
  disabled,
  style,
  textStyle,
  left,
  right,
  accessibilityLabel,
}: ButtonProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel ?? title}
    accessibilityState={{ disabled: !!disabled }}
    onPress={onPress}
    disabled={disabled}
    style={({ pressed }) => [
      s.base,
      { backgroundColor: bg[variant], minHeight: height },
      align === 'left' && s.left,
      pressed && s.pressed,
      disabled && s.disabled,
      style,
    ]}
  >
    {left}
    <Text
      style={[s.text, { color: fg[variant] }, align === 'left' && s.textLeft, textStyle]}
      numberOfLines={2}
    >
      {title}
    </Text>
    {right ? <View>{right}</View> : null}
  </Pressable>
);

const s = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  left: { justifyContent: 'flex-start' },
  pressed: { opacity: 0.75 },
  disabled: { opacity: 0.45 },
  text: { fontSize: font.body, fontWeight: '600', textAlign: 'center' },
  textLeft: { textAlign: 'left', flex: 1 },
});

export default Button;
