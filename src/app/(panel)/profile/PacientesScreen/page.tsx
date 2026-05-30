import { useState, useEffect } from 'react'
import { useAuth } from "@/src/contexts/AuthContext";
import { supabase } from "@/src/lib/supabase";
import { Text, StyleSheet, Alert, View, FlatList, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PlusButton from "@/src/components/PlusButton/PlusButton";
import GenericHeader from "@/src/components/GenericHeader";
import { router } from "expo-router";
import { GenericCard } from '@/src/components/GenericCard/Card';
import Sidebar from '@/src/components/Sidebar/Sidebar';

export default function Profile() {
  const { user, setAuth } = useAuth();
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState<any[] | null>([]);
  const [sidebarVisible, setSidebarVisible] = useState(false);
  
  async function handleSignOut() {
    setSidebarVisible(false);
    const { error } = await supabase.auth.signOut();
    setAuth(null);

    if (error) {
      Alert.alert('Error', 'Erro ao sair da conta, tente mais tarde.')
    }
  };

  function handlePress() {
    router.push('/(panel)/profile/NovoPacienteScreen/page')
  };

  function handleOpenSidebar() {
    setSidebarVisible(true);
  }

  function handleCloseSidebar() {
    setSidebarVisible(false);
  }

  function handleOpenProfile() {
    setSidebarVisible(false);
    router.push('/(panel)/profile/PerfilScreen/page');
  }

  function handlePressPaciente(patientId: string) {
      router.push({
        pathname: `/profile/PacienteScreen/[id]`,
        params: {id: patientId}
      })
  
      console.log(patientId);
    }

  async function getUserId() {
      const { data: { user } } = await supabase.auth.getUser();
  
      console.log(user?.id);
      return user?.id;
    }

  async function fetchUserPatients() {
    setLoading(true);
    const userId = await getUserId();

    if (!userId) {
      setLoading(false);
      return;
    }

    let { data: patients, error } = await supabase
      .from('patients')
      .select('*')
      .eq('nurse_id', userId)

    if (error) {
      console.log('Erro ao buscar pacientes: ', error.message);
    } else {
      setPatients(patients);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchUserPatients();
  }, [])

  return(
    <View style={styles.screen}>
      <GenericHeader
        title="Pacientes"
        hasArrowBack={false}
        showMenuButton
        onMenuPress={handleOpenSidebar}
      />
      <SafeAreaView style={styles.container}>

        <FlatList
          style={styles.patientsFlatList}
          data={patients}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => 
            <GenericCard
              name={item.name} 
              id={item.id} 
              label={"Paciente"}
              onPress={() => handlePressPaciente(item.id)}
            />}
          contentContainerStyle={{flexGrow: 1}}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateTitle}>
                {loading ? 'Carregando pacientes...' : 'Nenhum paciente cadastrado'}
              </Text>
              <Text style={styles.emptyStateText}>
                Use o botão de + para adicionar o primeiro paciente.
              </Text>
            </View>
          }
        />


        <PlusButton onPress={handlePress}/>

      </SafeAreaView>

      <Sidebar
        visible={sidebarVisible}
        user={user}
        onClose={handleCloseSidebar}
        onProfilePress={handleOpenProfile}
        onSignOut={handleSignOut}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5FA',
  },

  container:{
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },

  patientsFlatList: {
    flex: 1,
    marginTop: 30,
    marginRight: 24,
    marginLeft: 24,
  },

  emptyState: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyStateTitle: {
    color: '#4A4063',
    fontSize: 18,
    fontFamily: 'Ubuntu-Bold',
    textAlign: 'center',
    marginBottom: 8,
  },

  emptyStateText: {
    color: '#7D7391',
    fontSize: 14,
    fontFamily: 'Ubuntu-Regular',
    textAlign: 'center',
    lineHeight: 20,
  }
})