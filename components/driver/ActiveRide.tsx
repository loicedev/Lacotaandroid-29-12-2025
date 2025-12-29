import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal, Alert, StyleSheet, Dimensions } from "react-native";
import MapView, { Marker, PROVIDER_DEFAULT } from "react-native-maps";
import * as Location from "expo-location"; // Pour le GPS
import { MapPin, Phone, Users, X, CheckCircle, Clock, AlertTriangle } from "lucide-react-native";

// ✅ On reprend tes types exacts
interface Passenger {
  id: number;
  name: string;
  stop: string;
  phone: string;
  rating: number;
  status: string;
}

interface Ride {
  id: number;
  date: string;
  time: string;
  depart: string;
  arrivee: string;
  prix: string;
  distance: string;
  temps: string;
  places: number;
  complet: boolean;
  passagers: Passenger[];
}

interface ActiveRideProps {
  onComplete: () => void;
}

export default function ActiveRide({ onComplete }: ActiveRideProps) {
  const [selectedRide, setSelectedRide] = useState<number | null>(null);
  const [showPassengersModal, setShowPassengersModal] = useState(false);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [consent, setConsent] = useState<boolean | null>(null);

  // ✅ Données mockées (identiques à ton code Web)
  const rides: Ride[] = [
    {
      id: 1,
      date: "Lun 15 Sept.",
      time: "06:00 - 07:30",
      depart: "Bingerville Nouvelle gare",
      arrivee: "Shell Angré 7e tranche",
      prix: "1000",
      distance: "25 km",
      temps: "1h30min",
      places: 3,
      complet: false,
      passagers: [
        { id: 1, name: "Diomandé Noura", stop: "Angré Bluetooth", phone: "+2250701010101", rating: 5, status: "confirmé" },
        { id: 2, name: "Emmanuel Ake", stop: "Angré SICOMEX", phone: "+2250505050505", rating: 4, status: "confirmé" },
        { id: 3, name: "Sandra Kouakou", stop: "Angré SHELL", phone: "+2250788888888", rating: 5, status: "en attente" },
      ],
    },
    {
      id: 2,
      date: "Lun 15 Sept.",
      time: "06:00 - 07:30",
      depart: "Bingerville Nouvelle gare",
      arrivee: "LA COTA",
      prix: "1000",
      distance: "25 km",
      temps: "1h30min",
      places: 0,
      complet: true,
      passagers: [],
    },
  ];

  // ✅ Gestion GPS Native
  useEffect(() => {
    (async () => {
      if (consent) {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert("Permission refusée", "La localisation est nécessaire pour la carte.");
          return;
        }
        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
    })();
  }, [consent]);

  const handleFinishRide = () => {
    Alert.alert("Trajet terminé", "Retour au tableau de bord.", [
      { text: "OK", onPress: () => onComplete() }
    ]);
  };

  return (
    <View style={styles.container}>
      {/* En-tête Carte ou Consentement */}
      <View style={styles.mapContainer}>
        {consent === null ? (
          <View style={styles.consentBox}>
            <Text style={styles.consentText}>Autoriser la localisation GPS ?</Text>
            <View style={styles.consentButtons}>
              <TouchableOpacity onPress={() => setConsent(true)} style={[styles.btn, styles.btnGreen]}>
                <Text style={styles.btnText}>Oui</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setConsent(false)} style={[styles.btn, styles.btnOutline]}>
                <Text style={{color: '#666'}}>Non</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : consent && location ? (
          <MapView
            style={styles.map}
            provider={PROVIDER_DEFAULT}
            initialRegion={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
          >
            <Marker coordinate={location.coords} title="Vous êtes ici 📍" />
          </MapView>
        ) : (
          <View style={styles.consentBox}><Text>GPS Désactivé</Text></View>
        )}
      </View>

      <Text style={styles.sectionTitle}>Annonces du Grin 🚗</Text>

      {/* Liste des trajets */}
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {rides.map((ride) => (
          <TouchableOpacity
            key={ride.id}
            onPress={() => setSelectedRide(selectedRide === ride.id ? null : ride.id)}
            style={[
              styles.card,
              ride.complet ? styles.cardFull : styles.cardNormal
            ]}
          >
            <View style={styles.rowBetween}>
              <View>
                <Text style={styles.dateText}>{ride.date}</Text>
                <Text style={styles.subText}>{ride.time}</Text>
                <Text style={styles.routeText}>{ride.depart} → {ride.arrivee}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.priceText}>{ride.prix} F</Text>
                <Text style={styles.subText}>{ride.places} places</Text>
              </View>
            </View>

            {/* Détails Expandables */}
            {selectedRide === ride.id && (
              <View style={styles.expandedContent}>
                <View style={styles.infoRow}>
                  <MapPin size={16} color="gray" />
                  <Text style={styles.subText}> {ride.distance} • {ride.temps}</Text>
                </View>

                {ride.places > 0 && (
                  <TouchableOpacity 
                    style={[styles.btn, styles.btnPurple, { marginVertical: 10 }]}
                    onPress={() => setShowPassengersModal(true)}
                  >
                    <Users size={18} color="white" />
                    <Text style={styles.btnText}> Voir les passagers</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity onPress={handleFinishRide} style={[styles.btn, styles.btnGreen]}>
                  <CheckCircle size={18} color="white" />
                  <Text style={styles.btnText}> Terminer le trajet</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal Passagers */}
      <Modal visible={showPassengersModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Passagers inscrits</Text>
            
            {rides.find(r => r.id === selectedRide)?.passagers.map(p => (
              <View key={p.id} style={styles.passengerRow}>
                <View>
                  <Text style={styles.passengerName}>{p.name}</Text>
                  <Text style={styles.subText}>Arrêt: {p.stop}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{color: '#F59E0B'}}>{"★".repeat(p.rating)}</Text>
                  <Text style={{fontSize: 10, color: 'gray'}}>{p.status}</Text>
                </View>
              </View>
            ))}

            <TouchableOpacity 
              onPress={() => setShowPassengersModal(false)}
              style={[styles.btn, styles.btnPurple, { marginTop: 20 }]}
            >
              <X size={18} color="white" />
              <Text style={styles.btnText}> Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  mapContainer: { height: 250, width: '100%', marginBottom: 10 },
  map: { width: '100%', height: '100%' },
  consentBox: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FEF3C7', padding: 20 },
  consentText: { color: '#92400E', marginBottom: 10, textAlign: 'center' },
  consentButtons: { flexDirection: 'row', gap: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', margin: 15, color: '#333' },
  
  card: { marginHorizontal: 15, marginBottom: 15, padding: 15, borderRadius: 15, borderWidth: 1, elevation: 2 },
  cardNormal: { backgroundColor: 'white', borderColor: '#EEE' },
  cardFull: { backgroundColor: '#DCFCE7', borderColor: '#86EFAC' },
  
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  dateText: { fontWeight: 'bold', fontSize: 16, color: '#374151' },
  subText: { fontSize: 13, color: '#6B7280' },
  routeText: { marginTop: 4, color: '#4B5563' },
  priceText: { fontSize: 18, fontWeight: 'bold', color: '#8B4789' },
  
  expandedContent: { marginTop: 15, borderTopWidth: 1, borderTopColor: '#EEE', paddingTop: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  
  btn: { flexDirection: 'row', padding: 12, borderRadius: 8, justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnGreen: { backgroundColor: '#16A34A' },
  btnPurple: { backgroundColor: '#8B4789' },
  btnOutline: { borderWidth: 1, borderColor: '#CCC' },
  btnText: { color: 'white', fontWeight: '600' },

  // Styles Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: 'white', borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  passengerRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  passengerName: { fontWeight: '600', color: '#374151' }
});