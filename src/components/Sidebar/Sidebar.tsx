import { useEffect, useMemo, useRef } from 'react';
import { User } from '@supabase/supabase-js';
import { Ionicons } from '@expo/vector-icons';
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '@/src/constants/colors';
import { Ubuntu } from '@/src/constants/fonts';

interface SidebarProps {
  visible: boolean;
  user: User | null;
  onClose: () => void;
  onProfilePress: () => void;
  onSignOut: () => void;
}

const { width } = Dimensions.get('window');

function getUserDisplayName(user: User | null) {
  if (!user) {
    return 'Usuário';
  }

  return user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'Usuário';
}

function getInitials(displayName: string) {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return 'U';
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Sidebar({ visible, user, onClose, onProfilePress, onSignOut }: SidebarProps) {
  const translateX = useRef(new Animated.Value(-width)).current;
  const panelWidth = useMemo(() => Math.min(width * 0.74, 296), []);

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: visible ? 0 : -panelWidth,
      duration: 240,
      useNativeDriver: true,
    }).start();
  }, [panelWidth, translateX, visible]);

  const displayName = getUserDisplayName(user);
  const initials = getInitials(displayName);

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <Animated.View style={[styles.panel, { width: panelWidth, transform: [{ translateX }] }]}>
          <SafeAreaView style={styles.safeArea}>
            <View style={styles.headerArt}>
              <View style={styles.topAccent} />
              <View style={styles.decorativeCircleOne} />
              <View style={styles.decorativeCircleTwo} />

              <View style={styles.avatarHolder}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{initials}</Text>
                </View>
              </View>
            </View>

            <View style={styles.userBlock}>
              <Text style={styles.sectionLabel}>Minha conta</Text>
              <Text style={styles.userName}>{displayName}</Text>
              <Text style={styles.userEmail}>{user?.email || 'Nenhum email vinculado'}</Text>
            </View>

            <View style={styles.actionsContainer}>
              <Text style={styles.menuTitle}>Menu</Text>

              <Pressable style={styles.menuItem} onPress={onProfilePress}>
                <View style={[styles.menuIconWrap, styles.profileIconWrap]}>
                  <Ionicons name="person-circle-outline" size={22} color={colors.purple92} />
                </View>
                <View style={styles.menuTextBlock}>
                  <Text style={styles.menuItemTitle}>Perfil</Text>
                  <Text style={styles.menuItemSubtitle}>Ver dados da conta</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.purple60} />
              </Pressable>

              <Pressable style={styles.menuItem} onPress={onSignOut}>
                <View style={[styles.menuIconWrap, styles.logoutIconWrap]}>
                  <Ionicons name="log-out-outline" size={20} color={colors.purple92} />
                </View>
                <View style={styles.menuTextBlock}>
                  <Text style={styles.menuItemTitle}>Deslogar</Text>
                  <Text style={styles.menuItemSubtitle}>Encerrar a sessão atual</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.purple60} />
              </Pressable>
            </View>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(18, 12, 28, 0.35)',
  },

  backdrop: {
    flex: 1,
  },

  panel: {
    height: '100%',
    backgroundColor: colors.white,
    borderTopRightRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 8, height: 0 },
    elevation: 12,
    overflow: 'hidden',
  },

  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 22,
  },

  headerArt: {
    height: 140,
    marginHorizontal: -24,
    overflow: 'hidden',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  avatarHolder: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },

  topAccent: {
    position: 'absolute',
    inset: 0,
    backgroundColor: '#F6F1FB',
  },

  decorativeCircleOne: {
    position: 'absolute',
    top: 42,
    right: 12,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(120, 63, 142, 0.08)',
  },

  decorativeCircleTwo: {
    position: 'absolute',
    top: 92,
    right: 42,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(79, 18, 113, 0.08)',
  },

  userBlock: {
    marginTop: 18,
    paddingTop: 8,
    paddingBottom: 24,
    paddingHorizontal: 10,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.purple92,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  avatarText: {
    color: colors.white,
    fontFamily: Ubuntu.bold,
    fontSize: 22,
    letterSpacing: 0.5,
  },

  sectionLabel: {
    color: colors.purple60,
    fontSize: 12,
    fontFamily: Ubuntu.medium,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 6,
  },

  userName: {
    color: colors.purple200,
    fontSize: 22,
    fontFamily: Ubuntu.bold,
    marginBottom: 4,
  },

  userEmail: {
    color: '#7D7391',
    fontSize: 13,
    fontFamily: Ubuntu.regular,
    lineHeight: 18,
  },

  actionsContainer: {
    marginTop: 14,
    paddingTop: 18,
  },

  menuTitle: {
    color: colors.purple200,
    fontSize: 16,
    fontFamily: Ubuntu.bold,
    marginBottom: 16,
    paddingHorizontal: 4,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: '#F8F6FB',
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 14,
  },

  menuIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  profileIconWrap: {
    backgroundColor: 'rgba(201, 198, 215, 0.35)',
  },

  logoutIconWrap: {
    backgroundColor: 'rgba(191, 172, 200, 0.32)',
  },

  menuTextBlock: {
    flex: 1,
    paddingRight: 12,
  },

  menuItemTitle: {
    color: colors.purple200,
    fontSize: 16,
    fontFamily: Ubuntu.bold,
    marginBottom: 3,
  },

  menuItemSubtitle: {
    color: '#7D7391',
    fontSize: 12,
    fontFamily: Ubuntu.regular,
    lineHeight: 16,
  },
});