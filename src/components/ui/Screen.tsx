import React from 'react';
import { ScrollView, View, StyleSheet, StyleProp, ViewStyle, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme';

interface ScreenProps {
  children: React.ReactNode;
  /** Rolagem do conteúdo (padrão: true) */
  scroll?: boolean;
  /** Bordas seguras; telas dentro das abas não precisam da inferior */
  edges?: Edge[];
  /** Conteúdo fixo no rodapé (ex.: botão principal) */
  footer?: React.ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}

export const Screen = ({ children, scroll = true, edges = ['top', 'bottom'], footer, contentStyle }: ScreenProps) => (
  <SafeAreaView style={s.safe} edges={edges}>
    <KeyboardAvoidingView style={s.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {scroll ? (
        <ScrollView
          style={s.flex}
          contentContainerStyle={[s.content, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[s.flex, s.content, contentStyle]}>{children}</View>
      )}
      {footer ? <View style={s.footer}>{footer}</View> : null}
    </KeyboardAvoidingView>
  </SafeAreaView>
);

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    gap: spacing.md,
    flexGrow: 1,
  },
  footer: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, paddingTop: spacing.sm, gap: spacing.sm },
});

export default Screen;
