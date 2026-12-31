import React from 'react';
import { Alert } from 'react-native';
import { useRootNavigation } from '../../../navigation/useRootNavigation';
import { useUserRole } from '../../../context/UserRoleContext';
import { Screen, Card, Button, Title, Heading, Muted, StatRow, InfoLine, SectionTitle } from '../../../components/ui';
import { studentProfile as u, br } from '../../../mocks';
import { styles } from './ProfileScreen.styles';

const SETTINGS = ['Notificações', 'Tema', 'Idioma', 'Unidades'];
const ACCOUNT = ['Editar perfil', 'Alterar senha', 'Backup de dados', 'Privacidade na turma'];
const SUPPORT = ['Ajuda', 'Contato', 'Avaliar o app'];

// Itens de menu ainda sem tela própria: avisam que estão em construção.
const soon = (item: string) => Alert.alert(item, 'Esta opção ainda está em construção.');

const StudentProfileScreen = () => {
  const navigation = useRootNavigation();
  const { setRole } = useUserRole();

  const logout = () =>
    Alert.alert('Sair da conta?', 'Você volta para a tela de escolha de perfil.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => {
          setRole('aluno');
          navigation.reset({ index: 0, routes: [{ name: 'RoleSelection' }] });
        },
      },
    ]);

  const menu = (items: string[]) =>
    items.map((item) => <Button key={item} title={item} align="left" onPress={() => soon(item)} />);

  return (
    <Screen edges={['top']}>
      <Title accessibilityRole="header">{u.name}</Title>
      <Muted>
        {u.email}, nível {u.level}
      </Muted>

      <Card>
        <Heading>Informações pessoais</Heading>
        <InfoLine label="Idade" value={`${u.age} anos`} />
        <InfoLine label="Peso" value={`${br(u.weightKg)} kg`} />
        <InfoLine label="Altura" value={`${br(u.heightM, 2)} m`} />
        <InfoLine label="Objetivo" value={u.goal} />
      </Card>

      <Card>
        <StatRow
          items={[
            { value: String(u.totalWorkouts), label: 'treinos' },
            { value: `${u.totalHours} h`, label: 'tempo total' },
            { value: String(u.streakDays), label: 'dias seguidos' },
          ]}
        />
      </Card>

      <SectionTitle>Configurações</SectionTitle>
      {menu(SETTINGS)}

      <SectionTitle>Conta</SectionTitle>
      {menu(ACCOUNT)}

      <SectionTitle>Suporte</SectionTitle>
      {menu(SUPPORT)}

      <Button title="Sair da conta" variant="danger" onPress={logout} />
      <Muted style={styles.center}>Versão 1.0.0</Muted>
    </Screen>
  );
};

export default StudentProfileScreen;
