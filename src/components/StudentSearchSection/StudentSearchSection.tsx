import React from 'react';
import { View } from 'react-native';
import SearchInput from '../SearchInput';
import SearchButton from '../SearchButton';
import { styles } from './StudentSearchSection.styles';

interface StudentSearchSectionProps {
  value: string;
  onChangeText: (text: string) => void;
  onSearch: () => void;
  placeholder?: string;
}

const StudentSearchSection = ({
  value,
  onChangeText,
  onSearch,
  placeholder,
}: StudentSearchSectionProps) => (
  <View style={styles.container}>
    <SearchInput value={value} onChangeText={onChangeText} placeholder={placeholder} />
    <SearchButton onPress={onSearch} />
  </View>
);

export default StudentSearchSection;
