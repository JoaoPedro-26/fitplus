import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ProfileScreen.styles';

const ProfessorProfileScreen = () => (
  <SafeAreaView style={styles.container}>
    <ScrollView style={styles.scrollView}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="school" size={48} color="#007AFF" />
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={16} color="white" />
          </TouchableOpacity>
        </View>
        <Text style={styles.userName}>Prof. Ana Silva</Text>
        <Text style={styles.userEmail}>ana.silva@academia.com</Text>
        <Text style={styles.userLevel}>Personal Trainer</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações Profissionais</Text>
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Ionicons name="card" size={20} color="#666" />
            <Text style={styles.infoLabel}>CREF</Text>
            <Text style={styles.infoValue}>012345-G/SP</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="fitness" size={20} color="#666" />
            <Text style={styles.infoLabel}>Especialidade</Text>
            <Text style={styles.infoValue}>Hipertrofia</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="people" size={20} color="#666" />
            <Text style={styles.infoLabel}>Alunos ativos</Text>
            <Text style={styles.infoValue}>12</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time" size={20} color="#666" />
            <Text style={styles.infoLabel}>Experiência</Text>
            <Text style={styles.infoValue}>8 anos</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estatísticas Rápidas</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Alunos</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>48</Text>
            <Text style={styles.statLabel}>Treinos</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Dietas</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configurações</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="notifications" size={20} color="#666" />
            <Text style={styles.settingLabel}>Notificações</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="color-palette" size={20} color="#666" />
            <Text style={styles.settingLabel}>Tema</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="language" size={20} color="#666" />
            <Text style={styles.settingLabel}>Idioma</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Conta</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="person" size={20} color="#666" />
            <Text style={styles.settingLabel}>Editar Perfil</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="lock-closed" size={20} color="#666" />
            <Text style={styles.settingLabel}>Alterar Senha</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutButton}>
          <Ionicons name="log-out" size={20} color="#FF3B30" />
          <Text style={styles.logoutText}>Sair da Conta</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.versionText}>Versão 1.0.0</Text>
      </View>
    </ScrollView>
  </SafeAreaView>
);

export default ProfessorProfileScreen;
