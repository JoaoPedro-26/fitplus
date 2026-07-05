import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './SearchButton.styles';

interface SearchButtonProps {
  onPress: () => void;
  label?: string;
}

const SearchButton = ({ onPress, label = 'Buscar' }: SearchButtonProps) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Ionicons name="search" size={20} color="white" />
    <Text style={styles.text}>{label}</Text>
  </TouchableOpacity>
);

export default SearchButton;
