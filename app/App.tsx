import React from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import HealthCard from "../components/HealthCard";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top panel */}
        <View style={styles.topPanel}></View>

        {/* Bottom panel */}
        <View style={styles.bottomPanel}>
          <Text style={styles.title}>
            Résultant en une vie plus saine, équilibrée et durable
          </Text>

          <ScrollView contentContainerStyle={styles.cardsContainer}>
            <HealthCard title="Nutrition" info="0 problèmes détectés" grade="A" />
            <HealthCard title="Activité" info="30 min / jour" grade="A" />
            <HealthCard title="Sommeil" info="8 heures recommandées" grade="B" />
            <HealthCard title="Stress" info="Niveau bas" grade="A" />
            <HealthCard title="Hydratation" info="2L par jour" grade="A" />
            <HealthCard title="Check-up" info="Prochain : 6 mois" grade="A" />
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#1b0033",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
  },
  topPanel: {
    width: "100%",
    minHeight: 200,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 30,
    elevation: 10,
    marginBottom: 20,
  },
  bottomPanel: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 16,
    letterSpacing: -0.2,
  },
  cardsContainer: {
    flexDirection: "column",
    gap: 14,
  },
});
