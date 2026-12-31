// Peças pequenas reaproveitadas nas telas do aluno.
import React from 'react';
import { View, Text, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { colors, font, radius } from '../../theme';
import { Heading, Muted } from './Typography';

/** Etiqueta com borda laranja (método, músculo). */
export const Tag = ({ label }: { label: string }) => (
  <View style={s.tag}>
    <Text style={s.tagText}>{label}</Text>
  </View>
);

/** Link de voltar no topo ("Voltar", "Fechar", "Minha dieta"...). */
export const BackLink = ({ label = 'Voltar', onPress }: { label?: string; onPress: () => void }) => (
  <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={12} style={s.back}>
    <Text style={s.backText}>{label}</Text>
  </Pressable>
);

/** Linha de números com legenda (treinos, minutos, dias seguidos). */
export const StatRow = ({
  items,
  big,
  style,
}: {
  items: { value: string; label: string; color?: string }[];
  big?: boolean;
  style?: StyleProp<ViewStyle>;
}) => (
  <View style={[s.statRow, style]}>
    {items.map((it) => (
      <View key={it.label} style={s.stat}>
        <Text style={[big ? s.statBig : s.statValue, it.color ? { color: it.color } : null]}>{it.value}</Text>
        <Muted>{it.label}</Muted>
      </View>
    ))}
  </View>
);

/** Barra de progresso horizontal. */
export const ProgressBar = ({ pct, color = colors.primary, height = 6 }: { pct: number; color?: string; height?: number }) => (
  <View style={[s.track, { height, borderRadius: height / 2 }]}>
    <View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height, borderRadius: height / 2, backgroundColor: color }} />
  </View>
);

/** Círculo com a inicial do nome. */
export const Avatar = ({ name, size = 40 }: { name: string; size?: number }) => (
  <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
    <Text style={s.avatarText}>{name.trim().charAt(0).toUpperCase()}</Text>
  </View>
);

/** Grupo de botões em que só um fica ativo (períodos, opções A/B/C, Mural/Desafios). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  quiet,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  /** Botão inativo transparente em vez de cinza */
  quiet?: boolean;
}) {
  return (
    <View style={s.segRow}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o.value)}
            style={[s.seg, active ? s.segActive : quiet ? s.segQuiet : null]}
          >
            <Text style={[s.segText, active && { color: colors.onPrimary }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Linha "rótulo ........ valor". */
export const InfoLine = ({ label, value }: { label: string; value: string }) => (
  <View style={s.info}>
    <Muted>{label}</Muted>
    <Text style={s.infoValue}>{value}</Text>
  </View>
);

/** Título de seção entre cartões. */
export const SectionTitle = ({ children }: { children: string }) => <Heading style={{ marginTop: 4 }}>{children}</Heading>;

const s = StyleSheet.create({
  tag: { borderWidth: 1, borderColor: colors.primarySoft, borderRadius: radius.sm, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  tagText: { color: colors.primarySoft, fontSize: 13 },
  back: { alignSelf: 'flex-start', minHeight: 32, justifyContent: 'center' },
  backText: { color: colors.muted, fontSize: font.small },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  stat: { flex: 1 },
  statValue: { color: colors.text, fontSize: font.heading, fontWeight: '700' },
  statBig: { color: colors.text, fontSize: font.title, fontWeight: '700' },
  track: { backgroundColor: colors.cardHigh, overflow: 'hidden' },
  avatar: { backgroundColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.text, fontWeight: '700', fontSize: font.body },
  segRow: { flexDirection: 'row', gap: 10 },
  seg: { flex: 1, minHeight: 44, borderRadius: radius.md, backgroundColor: colors.cardHigh, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  segActive: { backgroundColor: colors.primary },
  segQuiet: { backgroundColor: 'transparent' },
  segText: { color: colors.text, fontWeight: '600', fontSize: font.body },
  info: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  infoValue: { color: colors.text, fontSize: font.body },
});
