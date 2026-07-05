import { useState } from 'react';
import type { MockStudent } from '../mocks';

export function useStudentSearch<T extends Pick<MockStudent, 'nome' | 'cpf'>>(items: T[]) {
  const [searchText, setSearchText] = useState('');
  const [filteredItems, setFilteredItems] = useState<T[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    setHasSearched(true);

    if (searchText.trim() === '') {
      setFilteredItems(items);
      return;
    }

    const normalizedSearch = searchText.toLowerCase();
    const normalizedCpfSearch = searchText.replace(/\D/g, '');

    setFilteredItems(
      items.filter(
        (item) =>
          item.nome.toLowerCase().includes(normalizedSearch) ||
          item.cpf.replace(/\D/g, '').includes(normalizedCpfSearch)
      )
    );
  };

  return {
    searchText,
    setSearchText,
    filteredItems,
    hasSearched,
    handleSearch,
  };
}
