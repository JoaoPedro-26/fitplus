import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../types/navigation';

/** Navegação tipada para as rotas do stack raiz (funciona também de dentro das abas). */
export const useRootNavigation = () => useNavigation<StackNavigationProp<RootStackParamList>>();
