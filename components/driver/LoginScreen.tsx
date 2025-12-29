import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, SafeAreaView } from "react-native";
import { ArrowLeft } from "lucide-react-native";
// import { sendOtpToPhone, confirmOtp } from "@/lib/firebaseClient"; // À réactiver quand le Recaptcha mobile sera prêt

interface LoginScreenProps {
  onComplete: (data: any) => void;
  onBack: () => void;
}

export default function LoginScreen({ onComplete, onBack }: LoginScreenProps) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 ÉTAPE 1 : SIMULATION ENVOI SMS
  const handleSendCode = async () => {
    if (phone.length < 8) {
      Alert.alert("Erreur", "Numéro invalide");
      return;
    }
    setLoading(true);
    // Simulation d'attente réseau
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      Alert.alert("Info", "Code de test : 123456");
    }, 1500);
  };

  // 🔹 ÉTAPE 2 : VÉRIFICATION CODE
  const handleVerifyCode = async () => {
    if (otp !== "123456") { // Code en dur pour le dev
      Alert.alert("Erreur", "Code invalide (utilisez 123456)");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // On simule un succès
      onComplete({
        phone: "+225" + phone,
        userRecord: { role: "driver", uid: "test-uid-mobile" }
      });
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={step === "phone" ? onBack : () => setStep("phone")} style={styles.backBtn}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CONNEXION</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {step === "phone" ? (
          /* Écran Téléphone */
          <View>
            <Text style={styles.label}>Entrez votre numéro de téléphone :</Text>
            <View style={styles.phoneRow}>
              <View style={styles.flagBox}>
                <Text style={styles.flagText}>🇨🇮 +225</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="01 02 03 04"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <TouchableOpacity 
              style={[styles.btn, (!phone.trim() || loading) && styles.btnDisabled]} 
              onPress={handleSendCode}
              disabled={loading || !phone.trim()}
            >
              {loading ? <ActivityIndicator color="white" /> : <Text style={styles.btnText}>Recevoir mon code</Text>}
            </TouchableOpacity>
          </View>
        ) : (
          /* Écran OTP */
          <View>
            <Text style={styles.label}>Code envoyé au +225 {phone}</Text>
            
            <TextInput
              style={styles.otpInput}
              placeholder="000000"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              textAlign="center"
            />

            <TouchableOpacity 
              style={[styles.btn, (otp.length < 6 || loading) && styles.btnDisabled]} 
              onPress={handleVerifyCode}
              disabled={loading || otp.length < 6}
            >
              {loading ? <ActivityIndicator color="white" /> : <Text style={styles.btnText}>Se connecter</Text>}
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFBF5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, alignItems: 'center', backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  backBtn: { padding: 4 },
  content: { padding: 20, marginTop: 20 },
  label: { fontSize: 16, marginBottom: 10, color: '#4B5563' },
  
  phoneRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  flagBox: { backgroundColor: '#F3F4F6', padding: 12, borderRadius: 8, justifyContent: 'center' },
  flagText: { fontWeight: 'bold' },
  phoneInput: { flex: 1, backgroundColor: 'white', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 12, fontSize: 18 },
  
  otpInput: { backgroundColor: 'white', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 15, fontSize: 24, letterSpacing: 5, marginBottom: 20 },
  
  btn: { backgroundColor: '#3B82F6', padding: 16, borderRadius: 12, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#93C5FD' },
  btnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});