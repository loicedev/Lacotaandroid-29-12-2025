import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, SafeAreaView } from 'react-native';
import { Car, User } from 'lucide-react-native';

interface WelcomeProps {
  onNavigate: (screen: any) => void;
}

export default function WelcomeScreen({ onNavigate }: WelcomeProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        {/* Logo / Titre */}
        <View style={styles.header}>
          <Text style={styles.title}>LA COTA</Text>
          <Text style={styles.subtitle}>Le transport communautaire 🇨🇮</Text>
        </View>

        <View style={styles.spacer} />

        {/* Boutons d'action */}
        <View style={styles.actions}>
          <TouchableOpacity 
            style={[styles.card, styles.driverCard]} 
            onPress={() => onNavigate('driver-login')}
          >
            <View style={styles.iconCircle}>
              <Car color="#166534" size={32} />
            </View>
            <View>
              <Text style={styles.cardTitle}>Je suis Chauffeur</Text>
              <Text style={styles.cardSub}>Publier un trajet, gagner de l'argent</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.card, styles.passengerCard]}
            onPress={() => onNavigate('passenger-home')}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#DBEAFE' }]}>
              <User color="#1E40AF" size={32} />
            </View>
            <View>
              <Text style={styles.cardTitle}>Je suis Passager</Text>
              <Text style={styles.cardSub}>Trouver un trajet, voyager serein</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Version Bêta 1.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 42, fontWeight: '900', color: '#8B4789', letterSpacing: 1 },
  subtitle: { fontSize: 16, color: '#666', marginTop: 5 },
  spacer: { height: 40 },
  actions: { gap: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, // Ombre sur Android
    borderWidth: 1,
    borderColor: '#EEE'
  },
  driverCard: { borderLeftWidth: 6, borderLeftColor: '#166534' },
  passengerCard: { borderLeftWidth: 6, borderLeftColor: '#1E40AF' },
  iconCircle: {
    width: 60, height: 60, borderRadius: 30,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 15
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  cardSub: { fontSize: 13, color: '#666', marginTop: 2 },
  footer: { textAlign: 'center', marginTop: 50, color: '#CCC' }
});