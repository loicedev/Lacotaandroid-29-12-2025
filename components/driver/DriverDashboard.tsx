import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { Wallet, Plus, MapPin, Mail, Info } from "lucide-react-native";

// Importe tes composants
import ActiveRide from "./ActiveRide";
import InfosDriver from "./InfosDriver";
// Note : Tu devras créer des fichiers "placeholder" pour WalletScreen et PublishRide 
// si tu ne me les as pas encore donnés, sinon ça va planter à l'import.

// Placeholder temporaires pour ce que je n'ai pas encore
const PlaceholderScreen = ({ name }: { name: string }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>Écran {name} en construction 🚧</Text>
  </View>
);

export default function DriverDashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState("rides");
  const [hasActiveRide, setHasActiveRide] = useState(false);

  // Si trajet actif, on prend tout l'écran
  if (hasActiveRide) {
    return <ActiveRide onComplete={() => setHasActiveRide(false)} />;
  }

  // Rendu du contenu principal
  const renderContent = () => {
    switch (activeTab) {
      case "wallet": return <PlaceholderScreen name="Portefeuille" />; // WalletScreen ici
      case "publish": return <PlaceholderScreen name="Publier" />; // PublishRide ici
      case "rides": return <ActiveRide onComplete={() => setHasActiveRide(true)} />;
      case "grin": return <PlaceholderScreen name="Le Grin" />;
      case "info": return <InfosDriver />;
      default: return <ActiveRide onComplete={() => setHasActiveRide(true)} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentArea}>
        {renderContent()}
      </View>

      {/* Barre de navigation du bas */}
      <View style={styles.bottomNav}>
        <NavButton icon={Wallet} label="Wallet" active={activeTab === "wallet"} onPress={() => setActiveTab("wallet")} />
        <NavButton icon={Plus} label="Publier" active={activeTab === "publish"} onPress={() => setActiveTab("publish")} highlight />
        <NavButton icon={MapPin} label="Trajets" active={activeTab === "rides"} onPress={() => setActiveTab("rides")} />
        <NavButton icon={Mail} label="Grin" active={activeTab === "grin"} onPress={() => setActiveTab("grin")} />
        <NavButton icon={Info} label="Infos" active={activeTab === "info"} onPress={() => setActiveTab("info")} />
      </View>
    </SafeAreaView>
  );
}

function NavButton({ icon: Icon, label, active, onPress, highlight }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.navBtn}>
      <View style={[styles.iconWrapper, highlight && styles.highlightWrapper]}>
        <Icon size={24} color={highlight ? "white" : active ? "#000" : "#9CA3AF"} />
      </View>
      <Text style={[styles.navLabel, { color: active ? "#000" : "#9CA3AF" }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  contentArea: { flex: 1 },
  bottomNav: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    backgroundColor: 'white', 
    borderTopWidth: 1, 
    borderTopColor: '#E5E7EB', 
    paddingVertical: 10,
    paddingBottom: 20 // Pour les écrans sans bouton physique
  },
  navBtn: { alignItems: 'center', justifyContent: 'center' },
  navLabel: { fontSize: 10, marginTop: 4, fontWeight: '500' },
  iconWrapper: { padding: 5, borderRadius: 10 },
  highlightWrapper: { backgroundColor: '#8B4789', borderRadius: 12, padding: 8, marginTop: -15 }
});