import { StyleSheet, ScrollView, Text, View, Image } from "react-native";
import React from "react";
import { properties } from "@/data/properties";
import { Link } from "expo-router";
import CallButton from "./CallButton";
import WhatsAppButton from "./WhatsappButton";
import ImageSlider from './ImageSlider';

const PropertyCard = () => {
  return (
    <View>
      <View>
        {properties.map((property) => (
          <Link
            key={property.id}
            style={styles.propertyCard}
            href={`/property/${property.id}`}
          >
            <View style={styles.propertyImageContainer}>
                <ImageSlider images={property.imageGallery} />
                <View style={styles.favbtnContainer}>
                    <Image source={require("../assets/images/heart-outline.png")} style={styles.favbtn} />
                </View>
            </View>
            <View style={styles.propertyDetails}>
                <View style={styles.detailRow}>
                    <Text style={styles.propertyPrice}>
                    {property.price} {property.currency}
                    </Text>
                    <Text>
                        {`${property.specs.size.value} ${property.specs.size.unit}`}
                    </Text>
                </View>
                <View>
                    <Text style={styles.propertySpecs}>
                        {property.specs.beds} • {property.specs.baths} • {property.specs.builtYear} • {property.specs.size.value} {property.specs.size.unit}
                    </Text>
                </View>
                <Text style={styles.propertyLocation}>
                {property.location.area}, {property.location.city}
                </Text>
                <Text style={styles.agentName}>
                    {property.agent.name}
                </Text>
                <View style={styles.buttonContainer}>
                    <CallButton
                    style={styles.callbtn}
                    phoneNumber={property.agent.phoneNumber}
                    image={require("../assets/images/phone-icon.png")}
                    />
                    <WhatsAppButton
                    style={styles.whatsappbtn}
                    phoneNumber={property.agent.whatsappNumber}
                    message={property.agent.message}
                    image={require("../assets/images/whatsapp-dark.png")}
                    />
                </View>
            </View>
          </Link>
        ))}
      </View>
    </View>
  );
};

export default PropertyCard;

const styles = StyleSheet.create({
  propertyCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 16,
    overflow: "hidden",
  },
  propertyImageContainer: {
    width: '100%',
    position: 'relative',
    height: 200,
  },
  favbtnContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#00000080',
    padding: 8,
    borderRadius: 25,
  },
  favbtn: {
    width: 10,
    height: 10,
  },
  propertyDetails: {
    width: "100%",
    padding: 8,
    position: 'relative',
  },
  detailRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  propertyPrice: {
    fontSize: 18,
    color: "#000000",
    fontWeight: 900,
  },
  propertySpecs: {
    fontSize: 14,
    color: "#6b6b6b",
    fontWeight: 600,
  },
  propertyLocation: {
    fontSize: 14,
    color: "#6b6b6b",
    fontWeight: 900,
  },
  agentName: {
    fontSize: 14,
    color: "#6b6b6b",
    fontWeight: 900,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    right: 8,
    flexDirection: "row",
    gap: 8,
  },
  callbtn: {
    width: 10,
    height: 10,
  },
  whatsappbtn: {
    width: 10,
    height: 10,
  }
});
