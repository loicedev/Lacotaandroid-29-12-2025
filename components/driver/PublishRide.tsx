import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Platform } from "react-native";
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Calendar, Clock, Users } from "lucide-react-native";

// On importe tes données consolidées
// Assure-toi que LINES est bien exporté depuis ton fichier lib/lines-data.ts
// Pour cet exemple, je reprends ta structure locale "lignes" pour éviter les erreurs d'import
const LIGNES_DATA: any = {
  line1: ["Bingerville Nouvelle Gare", "Nouveau Goudron", "Carrefour Cascade"], // J'ai raccourci pour l'exemple
  line2: ["Bingerville Nouvelle Gare", "Freeworld Hôtel", "Carrefour La Vie"],
  // ... Ajoute tes autres lignes ici
};

export default function PublishRide() {
  const [formData, setFormData] = useState({
    line: "line1",
    departure: "",
    arrival: "",
    seats: "",
  });

  // Gestion Date & Heure
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentStops = LIGNES_DATA[formData.line] || [];

  const handleSubmit = async () => {
    if (!formData.departure || !formData.arrival || !formData.seats) {
      Alert.alert("Attention", "Merci de remplir tous les champs.");
      return;
    }

    setLoading(true);
    // Simulation API
    setTimeout(() => {
        setLoading(false);
        Alert.alert("Succès", "Trajet publié avec succès ✅");
        // Reset form
        setFormData({ ...formData, seats: "" });
    }, 1500);
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) setDate(selectedDate);
  };

  const onTimeChange = (event: any, selectedDate?: Date) => {
    setShowTimePicker(false);
    if (selectedDate) setDate(selectedDate); // La date contient aussi l'heure
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PUBLIER UN TRAJET</Text>
      </View>

      <View style={styles.form}>
        {/* LIGNE */}
        <Text style={styles.label}>Ligne</Text>
        <View style={styles.pickerWrapper}>
            <Picker
                selectedValue={formData.line}
                onValueChange={(val) => setFormData({ ...formData, line: val, departure: "", arrival: "" })}
            >
                {Object.keys(LIGNES_DATA).map((key) => (
                    <Picker.Item key={key} label={`Ligne ${key.replace("line", "")}`} value={key} />
                ))}
            </Picker>
        </View>

        {/* DÉPART */}
        <Text style={styles.label}>Point de départ</Text>
        <View style={styles.pickerWrapper}>
            <Picker
                selectedValue={formData.departure}
                onValueChange={(val) => setFormData({ ...formData, departure: val })}
            >
                <Picker.Item label="Choisir un arrêt..." value="" />
                {currentStops.map((stop: string, idx: number) => (
                    <Picker.Item key={idx} label={stop} value={stop} />
                ))}
            </Picker>
        </View>

        {/* ARRIVÉE */}
        <Text style={styles.label}>Point d'arrivée</Text>
        <View style={styles.pickerWrapper}>
            <Picker
                selectedValue={formData.arrival}
                onValueChange={(val) => setFormData({ ...formData, arrival: val })}
            >
                <Picker.Item label="Choisir un arrêt..." value="" />
                {currentStops.map((stop: string, idx: number) => (
                    <Picker.Item key={idx} label={stop} value={stop} />
                ))}
            </Picker>
        </View>

        {/* DATE & HEURE (Ligne double) */}
        <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
                <Text style={styles.label}>Date</Text>
                <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateBtn}>
                    <Calendar size={20} color="#6B7280" />
                    <Text style={{ marginLeft: 8 }}>{date.toLocaleDateString()}</Text>
                </TouchableOpacity>
            </View>

            <View style={{ flex: 1 }}>
                <Text style={styles.label}>Heure</Text>
                <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.dateBtn}>
                    <Clock size={20} color="#6B7280" />
                    <Text style={{ marginLeft: 8 }}>
                        {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>

        {/* Pickers natifs (s'affichent en modal ou bottom sheet) */}
        {showDatePicker && (
            <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />
        )}
        {showTimePicker && (
            <DateTimePicker value={date} mode="time" display="default" onChange={onTimeChange} />
        )}

        {/* PLACES */}
        <Text style={styles.label}>Nombre de places</Text>
        <View style={styles.inputWrapper}>
            <Users size={20} color="#6B7280" style={{ marginRight: 10 }} />
            <TextInput
                placeholder="Ex : 3"
                keyboardType="numeric"
                value={formData.seats}
                onChangeText={(t) => setFormData({ ...formData, seats: t })}
                style={{ flex: 1, height: 40 }}
            />
        </View>

        {/* BOUTON ACTION */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={loading}>
            <Text style={styles.submitBtnText}>{loading ? "Publication..." : "Publier le trajet"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.outlineBtn}>
            <Text style={styles.outlineBtnText}>+ PROPOSER UNE NOUVELLE LIGNE</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  header: { backgroundColor: 'white', padding: 15, borderBottomWidth: 1, borderBottomColor: '#EEE', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  form: { padding: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, marginTop: 12, color: '#1F2937' },
  
  pickerWrapper: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, backgroundColor: 'white', overflow: 'hidden' },
  
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  dateBtn: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 12, backgroundColor: 'white' },
  
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, paddingHorizontal: 10, backgroundColor: 'white', height: 50 },
  
  submitBtn: { backgroundColor: '#3B82F6', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 25 },
  submitBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  
  outlineBtn: { borderWidth: 2, borderColor: '#EF4444', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 15 },
  outlineBtnText: { color: '#EF4444', fontSize: 16, fontWeight: 'bold' },
});