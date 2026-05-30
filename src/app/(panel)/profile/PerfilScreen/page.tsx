import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/src/contexts/AuthContext';
import GenericHeader from '@/src/components/GenericHeader';
import colors from '@/src/constants/colors';
import { Ubuntu } from '@/src/constants/fonts';

export default function PerfilScreen() {
  const { user } = useAuth();
  const displayName = user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Usuário';

  return (
    <View style={styles.screen}>
      <GenericHeader title="Perfil" hasArrowBack />

      <SafeAreaView style={styles.container}>
        <View style={styles.heroCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={30} color={colors.white} />
          </View>

          <Text style={styles.title}>{displayName}</Text>
          <Text style={styles.subtitle}>{user?.email || 'Email não informado'}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionLabel}>Dados da conta</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nome</Text>
            <Text style={styles.infoValue}>{displayName}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>E-mail</Text>
            <Text style={styles.infoValue}>{user?.email || 'Sem e-mail vinculado'}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ID</Text>
            <Text style={styles.infoValue}>{user?.id || 'Sem identificação disponível'}</Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5FA',
  },

  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
    paddingHorizontal: 24,
  },

  heroCard: {
    backgroundColor: colors.white,
    borderRadius: 28,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 18,
    shadowColor: '#BFAEC8',
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: colors.purple92,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  title: {
    color: colors.purple200,
    fontFamily: Ubuntu.bold,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 6,
  },

  subtitle: {
    color: '#7D7391',
    fontFamily: Ubuntu.regular,
    fontSize: 14,
    textAlign: 'center',
  },

  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 28,
    paddingVertical: 22,
    paddingHorizontal: 22,
    shadowColor: '#BFAEC8',
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },

  sectionLabel: {
    color: colors.purple60,
    fontSize: 12,
    fontFamily: Ubuntu.medium,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    marginBottom: 18,
  },

  infoRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEAF3',
  },

  infoLabel: {
    color: '#8D829E',
    fontFamily: Ubuntu.medium,
    fontSize: 12,
    marginBottom: 5,
  },

  infoValue: {
    color: colors.purple200,
    fontFamily: Ubuntu.regular,
    fontSize: 15,
    lineHeight: 21,
  },
});