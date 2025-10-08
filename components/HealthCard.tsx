import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  title: string;
  info: string;
  grade: string;
}

export default function HealthCard({ title, info, grade }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{title}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{grade}</Text>
        </View>
      </View>
      <Text style={styles.info}>{info}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 84,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
    marginBottom: 14,
    flexBasis: "48%",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "700",
  },
  badge: {
    minWidth: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(45, 200, 140, 0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(45,200,140,0.18)",
  },
  badgeText: {
    color: "#0b6f3a",
    fontWeight: "700",
    fontSize: 14,
  },
  info: {
    fontSize: 13,
    color: "#bdb6c9",
    marginTop: 6,
  },
});
