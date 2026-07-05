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

const StudentProfileScreen = () => (
  <SafeAreaView style={styles.container}>
    <ScrollView style={styles.scrollView}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color="#007AFF" />
          </View>
          <TouchableOpacity style={styles.editAvatarButton}>
            <Ionicons name="camera" size={16} color="white" />
          </TouchableOpacity>
        </View>
        <Text style={styles.userName}>João Pedro</Text>
        <Text style={styles.userEmail}>joao.pedro@email.com</Text>
        <Text style={styles.userLevel}>Nível Intermediário</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informações Pessoais</Text>
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Ionicons name="calendar" size={20} color="#666" />
            <Text style={styles.infoLabel}>Idade</Text>
            <Text style={styles.infoValue}>28 anos</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="scale" size={20} color="#666" />
            <Text style={styles.infoLabel}>Peso</Text>
            <Text style={styles.infoValue}>75.5 kg</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="resize" size={20} color="#666" />
            <Text style={styles.infoLabel}>Altura</Text>
            <Text style={styles.infoValue}>1.75 m</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="flag" size={20} color="#666" />
            <Text style={styles.infoLabel}>Objetivo</Text>
            <Text style={styles.infoValue}>Ganhar Massa</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estatísticas Rápidas</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>156</Text>
            <Text style={styles.statLabel}>Treinos</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>89h</Text>
            <Text style={styles.statLabel}>Tempo Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>Dias Seguidos</Text>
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
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="scale" size={20} color="#666" />
            <Text style={styles.settingLabel}>Unidades</Text>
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
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="cloud-download" size={20} color="#666" />
            <Text style={styles.settingLabel}>Backup de Dados</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Suporte</Text>
        <View style={styles.settingsContainer}>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="help-circle" size={20} color="#666" />
            <Text style={styles.settingLabel}>Ajuda</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="mail" size={20} color="#666" />
            <Text style={styles.settingLabel}>Contato</Text>
            <Ionicons name="chevron-forward" size={20} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="star" size={20} color="#666" />
            <Text style={styles.settingLabel}>Avaliar App</Text>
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

export default StudentProfileScreen;
