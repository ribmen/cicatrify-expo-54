import { GenericCard } from "@/src/components/GenericCard/Card";
import GenericHeader from "@/src/components/GenericHeader";
import { PatientCard } from "@/src/components/PatientCard/Card";
import PlusButton from "@/src/components/PlusButton/PlusButton";
import { supabase } from "@/src/lib/supabase";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";

export default function PatientScreen() {
  type IndexedRegion = {
    name: string;
    index: number;
  }

  const { id } = useLocalSearchParams();

  const idValue: string = Array.isArray(id) ? id[0] : id;

  const [regions, setRegions] = useState<IndexedRegion[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [patient, setPatient] = useState<any>();
  const [patientName, setPatientName] = useState('');
  const [patientBirthdate, setPatientBirthdate] = useState('');

  async function fetchUserPatients() {
    setLoading(true);
  
    if (!id) {
      setRegions([]);
      setLoading(false);
      return;
    }
  
    let { data: patient, error } = await supabase
      .from('patients')
      .select('name, birthdate, regions')
      .eq('id', id)
      .single(); // Garante que retorna um único objeto, não um array
  
    if (error) {
      console.log('Erro ao carregar dados de paciente: ', error.message);
      setRegions([]);
    } else if (patient) {
      console.log(patient.name, patient.birthdate);
      console.log("este é o paciente: ", patient);
      setPatientName(patient.name);
      setPatientBirthdate(patient.birthdate);

      const regions: { name: string; index: number}[] = (patient.regions ?? []).map((region: string, index: number) => ({
        name: region,
        index: index
      }));

      setRegions(regions);
      console.log("AS REGIOES: ", regions);
      console.log('este é o id value: ', idValue)
    }
    setLoading(false);
  }

  useFocusEffect(
    useCallback(() => {
      fetchUserPatients();
    }, [id])
  );

  function handlePress() {
      router.push({
        pathname: '/profile/PacienteScreen/NovaRegiaoDo/[id]',
        params: {id: idValue}
      })
      console.log("Clicado nova REGIAO")
    };
  
  function handlePressGenericCard(id: string, index: number) {
      router.push({
        pathname: '/(panel)/profile/PacienteScreen/ImagensDo/[id]',
        params: {id: id, index: index}
      })
    };
  
  return (
    <View style={{flexGrow: 1}}>
      <GenericHeader title="Regiões" hasArrowBack={true}/>
      <SafeAreaView style={styles.container}>
      <PatientCard patientName={patientName} patientDatebirth={patientBirthdate}/>

        <FlatList
          style={styles.patientsFlatList}
          data={regions}
          ListEmptyComponent={
            !loading ? (
              <Text style={styles.emptyText}>Ainda não existem regiões cadastradas</Text>
            ) : null
          }
          renderItem={({ item, index }) => 
          <GenericCard 
            name={item.name} 
            index={item.index}
            id={idValue} 
            label="Região"
            onPress={() => handlePressGenericCard(idValue, index)}
           />
          }
          contentContainerStyle={{flexGrow: 1}}
        />

      <PlusButton onPress={handlePress}/>
      </SafeAreaView>

    </View>
  )
}

const styles = StyleSheet.create({
  container:{
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      marginTop: 0,
      padding: 0
    },
  
    patientsFlatList: {
      flex: 1,
      marginTop: 30,
      marginRight: 24,
      marginLeft: 24,
    },

    emptyText: {
      textAlign: 'center',
      marginTop: 24,
      color: '#6B6B6B',
      fontFamily: 'Ubuntu',
      fontSize: 16,
    }
})