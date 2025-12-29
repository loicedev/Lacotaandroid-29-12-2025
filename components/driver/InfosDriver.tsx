import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert, Image } from "react-native";
import { Camera } from "lucide-react-native";

export default function InfosDriver() {
  const [infos, setInfos] = useState<any>({ nom: "", prenoms: "", profession: "" });

  // Fonction générique pour changer le texte
  const handleChange = (name: string, value: string) => {
    setInfos({ ...infos, [name]: value });
  };

  const handleFakeUpload = (field: string) => {
    Alert.alert("Photo", "Ici on ouvrira la caméra plus tard avec expo-image-picker 📸");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      <Text style={styles.title}>Mes Informations</Text>

      {/* Section Perso */}
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Je suis :</Text>
        <CustomInput label="Nom" value={infos.nom} onChange={(v) => handleChange("nom", v)} />
        <CustomInput label="Prénoms" value={infos.prenoms} onChange={(v) => handleChange("prenoms", v)} />
        <CustomInput label="Profession" value={infos.profession} onChange={(v) => handleChange("profession", v)} />
        
        <View style={styles.row}>
            <UploadButton label="CNI Recto" onPress={() => handleFakeUpload('cni_recto')} />
            <UploadButton label="CNI Verso" onPress={() => handleFakeUpload('cni_verso')} />
        </View>
      </View>

      {/* Section Véhicule */}
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>Mon Véhicule :</Text>
        <CustomInput label="Marque" placeholder="Ex: Toyota" />
        <CustomInput label="Matricule" placeholder="Ex: 1234 AB 01" />
        <UploadButton label="Photo du véhicule" onPress={() => handleFakeUpload('car')} fullWidth />
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={() => Alert.alert("Succès", "Infos sauvegardées ✅")}>
        <Text style={styles.saveBtnText}>Enregistrer tout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Petits composants réutilisables pour alléger le code
const CustomInput = ({ label, value, onChange, placeholder }: any) => (
  <View style={{ marginBottom: 12 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput 
      style={styles.input} 
      value={value} 
      onChangeText={onChange} 
      placeholder={placeholder}
      placeholderTextColor="#9CA3AF"
    />
  </View>
);

const UploadButton = ({ label, onPress, fullWidth }: any) => (
  <TouchableOpacity 
    onPress={onPress} 
    style={[styles.uploadBtn, fullWidth ? { width: '100%' } : { flex: 1, marginHorizontal: 4 }]}
  >
    <Camera size={20} color="#666" />
    <Text style={styles.uploadText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1F2937' },
  section: { marginBottom: 25, backgroundColor: 'white', padding: 15, borderRadius: 12, elevation: 1 },
  sectionHeader: { fontSize: 18, fontWeight: '600', marginBottom: 15, color: '#374151' },
  label: { fontSize: 14, color: '#4B5563', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 10, fontSize: 16, color: 'black' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  uploadBtn: { borderWidth: 1, borderColor: '#D1D5DB', borderStyle: 'dashed', borderRadius: 8, padding: 15, alignItems: 'center', justifyContent: 'center', marginTop: 5 },
  uploadText: { fontSize: 12, color: '#666', marginTop: 4 },
  saveBtn: { backgroundColor: '#10B981', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 30 },
  saveBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});