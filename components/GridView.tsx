import { Link } from "expo-router";
import React from "react";
import { StyleSheet, ScrollView, Text, View, Image } from "react-native";
import { properties } from "@/data/properties";
import PropertyCard from "./PropertyCard";

export default function GridView() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to Pahlay Ghar!</Text>
      <Text style={styles.body}>Top Picks</Text>
      <View style={styles.topPicks}>
        <PropertyCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 75,
  },
  topPicks: {
    flexDirection: "column",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    marginBottom: 8,
  },
});
