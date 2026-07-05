import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './SearchInput.styles';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchInput = ({
  value,
  onChangeText,
  placeholder = 'Buscar por nome ou CPF...',
}: SearchInputProps) => (
  <View style={styles.container}>
    <Ionicons name="search" size={20} color="#666" style={styles.icon} />
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      placeholderTextColor="#999"
    />
    {value.length > 0 && (
      <TouchableOpacity onPress={() => onChangeText('')}>
        <Ionicons name="close-circle" size={20} color="#666" />
      </TouchableOpacity>
    )}
  </View>
);

export default SearchInput;
