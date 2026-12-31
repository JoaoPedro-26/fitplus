import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, font } from '../../theme';

/** Desenhos dos ícones das abas, iguais ao desenho (traço de 2px em grade 24x24). */
export const TAB_ICONS: Record<string, string> = {
  home: 'M3 11l9-8 9 8v10H3z',
  workouts: 'M4 8v8M8 5v14M16 5v14M20 8v8M8 12h8',
  class: 'M8 11a3 3 0 100-6 3 3 0 000 6M2 20c0-7 12-7 12 0M17 11a3 3 0 100-6M17 14c3 0 5 2 5 6',
  progress: 'M3 17l6-6 4 4 8-8',
  profile: 'M12 11a4 4 0 100-8 4 4 0 000 8M4 21c0-9 16-9 16 0',
};

export const StrokeIcon = ({ d, color, size = 22 }: { d: string; color: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d={d} />
  </Svg>
);

/** Barra de abas do aluno. O ícone de cada aba vem do nome da rota. */
const ROUTE_ICON: Record<string, string> = {
  Home: TAB_ICONS.home,
  Workouts: TAB_ICONS.workouts,
  Class: TAB_ICONS.class,
  Progress: TAB_ICONS.progress,
  Profile: TAB_ICONS.profile,
};

export const TabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = typeof options.title === 'string' ? options.title : route.name;
        const focused = state.index === index;
        const color = focused ? colors.primary : colors.muted;

        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
            onPress={onPress}
            style={s.item}
          >
            <StrokeIcon d={ROUTE_ICON[route.name] ?? TAB_ICONS.home} color={color} />
            <Text style={[s.label, { color }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const s = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 10,
    paddingHorizontal: 8,
    backgroundColor: colors.bg,
    borderTopWidth: 1,
    borderTopColor: colors.cardHigh,
  },
  item: { alignItems: 'center', gap: 4, minWidth: 60, minHeight: 44, justifyContent: 'center' },
  label: { fontSize: font.tiny },
});

export default TabBar;
