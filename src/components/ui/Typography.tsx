import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { colors, font } from '../../theme';

export const Title = ({ style, ...rest }: TextProps) => <Text style={[s.title, style]} {...rest} />;
export const Heading = ({ style, ...rest }: TextProps) => <Text style={[s.heading, style]} {...rest} />;
export const Body = ({ style, ...rest }: TextProps) => <Text style={[s.body, style]} {...rest} />;
export const Muted = ({ style, ...rest }: TextProps) => <Text style={[s.muted, style]} {...rest} />;

const s = StyleSheet.create({
  title: { color: colors.text, fontSize: font.title, fontWeight: '700' },
  heading: { color: colors.text, fontSize: font.heading, fontWeight: '700' },
  body: { color: colors.text, fontSize: font.body, lineHeight: 21 },
  muted: { color: colors.muted, fontSize: font.small, lineHeight: 19 },
});
