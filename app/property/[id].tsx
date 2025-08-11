import { ThemedText } from "@/components/ThemedText";
import { properties } from "@/data/properties";
import { PropertyDetail } from "@/types/property";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
    Text
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function PropertyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <View style={styles.container}>
        <ThemedText>Property not found</ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View><Text style = {styles.mainText} >Hello</Text></View>
      <ScrollView>
        <ProductImage
          images={property.imageGallery}
          count={property.photosCount}
        />
        <View style={styles.content}>
          <PropertyHeader property={property} />
          <SpecsRow specs={property.specs} />
          <ScoreSection
            overall={property.propertyScore}
            categories={property.categoryScores}
          />

          <View style={styles.featuresContainer}>
            <ThemedText style={styles.sectionTitle}>Features</ThemedText>
            <ExpandableList data={property.features} initialCount={4}>
              {(item, index) => (
                <View
                  key={item.key}
                  style={[
                    styles.featureItem,
                    index % 2 === 0 ? styles.rowEven : styles.rowOdd,
                  ]}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Ionicons name={item.iconName} size={24} color="#666" />
                    <ThemedText style={styles.featureKey}>
                      {" "}
                      {item.key}
                    </ThemedText>
                  </View>
                  <ThemedText style={styles.featureValue}>
                    {item.value}
                  </ThemedText>
                </View>
              )}
            </ExpandableList>
          </View>
          <View style={styles.descriptionContainer}>
            <ThemedText style={styles.sectionTitle}>Description</ThemedText>
            <ExpandableText text={property.description.text} lines={3} />
          </View>
          {/* <ScoreBadge label="Walkability" score={property.walkabilityScore} /> */}
          <AmenitiesList items={property.nearbyAmenities} />
          <AddCommute
            score={property.walkabilityScore}
          />
          <View style={styles.marketSection}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <ThemedText style={styles.sectionTitle}>
                Market Analysis
              </ThemedText>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 10,
                  gap: 8,
                  borderColor: "#E6E6E6",
                  borderWidth: 1,
                  padding: 2,
                  borderRadius: 8,
                }}
              >
                <Ionicons name="calendar-outline" size={24} color="#666" />
                <ThemedText style={styles.marketLabel}>Last 5 years</ThemedText>
              </View>
            </View>
            <MarketSummary market={property.marketValue} />
          </View>
          <AgentCard agent={property.agent} />
        </View>
      </ScrollView>
    </View>
  );
}

/** Subcomponents **/


function ProductImage ({ images, count }: { images: string[]; count: number }) {
  return (
    <View style={styles.galleryContainer}>
      <View style={{ flexDirection: "column", gap: 10 }}>
        <View>
          <Image source={{ uri: images[0] }} style={styles.productImage} />
        </View>
        <View style={styles.productSmallImagesContainer}>
          {images.slice(1, 4).map((image, index) => (
            <Image key={index} source={{ uri: images[index] }} style={styles.productSmallImages} />
          ))}
        </View>
      </View>
    </View>
  );
}

function PropertyHeader({ property }: { property: PropertyDetail }) {
  return (
    <View style={styles.header}>
      <ThemedText style={styles.title}>{property.description.title}</ThemedText>
      <View style={styles.priceContainer}>
        <ThemedText style={styles.price}>
          {property.price} {property.currency}
        </ThemedText>
        {property.isVerified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={20} color="#2E8B57" />
            <ThemedText style={styles.verifiedText}>Verified</ThemedText>
          </View>
        )}
      </View>
      <ThemedText style={styles.location}>
        {property.location.area}, {property.location.city}
      </ThemedText>
    </View>
  );
}

function SpecsRow({ specs }: { specs: PropertyDetail["specs"] }) {
  return (
    <View style={styles.specsContainer}>
      <SpecItem icon="bed-outline" label={`${specs.beds}`} subtitle="Beds" />
      <SpecItem
        icon="water-outline"
        label={`${specs.baths}`}
        subtitle="Baths"
      />
      <SpecItem
        icon="resize-outline"
        label={`${specs.size.value} ${specs.size.unit}`}
        subtitle="Size"
      />
      <SpecItem
        icon="calendar-outline"
        label={`${specs.builtYear}`}
        subtitle="Built"
      />
    </View>
  );
}

function SpecItem({
  icon,
  label,
  subtitle,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  subtitle: string;
}) {
  return (
    <View style={styles.specItem}>
      <Ionicons name={icon} size={24} color="#666" />
      <ThemedText style={styles.specText}>{label}</ThemedText>
      <ThemedText style={styles.specSubtext}>{subtitle}</ThemedText>
    </View>
  );
}

function ScoreSection({
  overall,
  categories,
}: {
  overall: number;
  categories: PropertyDetail["categoryScores"];
}) {
  const getIconBackgroundColor = (name: string) => {
    switch (name) {
      case "Schools":
        return "#EFAD44";
      case "Hospitals":
        return "#EF4444";
      case "Parks & Recreational Areas":
        return "#0B825A";
      case "Transportation":
        return "#4494EF";
      case "Market Trends":
        return "#4494EF";
      default:
        return "#9646CC"; // fallback color
    }
  };

  return (
    <View style={styles.scoresContainer}>
      <View style={styles.scoreHeader}>
        <ThemedText style={styles.sectionTitle}>Property Score</ThemedText>
        <View style={styles.overallScore}>
          <ThemedText style={styles.scoreNumber}>
            Overall rating: {overall}
          </ThemedText>
          <ThemedText style={styles.scoreMax}>/10</ThemedText>
        </View>
      </View>
      {categories.map((cat, i) => (
        <View key={i} style={styles.categoryScore}>
          <Ionicons
            name={cat.iconName}
            size={24}
            color="#ffffff"
            style={{
              backgroundColor: getIconBackgroundColor(cat.name),
              padding: 10,
              marginRight: 10,
              borderRadius: 5,
            }}
          />
          <View style={styles.categoryLabel}>
            <View style={{ flexDirection: "column" }}>
              <ThemedText style={styles.categoryName}>{cat.name}</ThemedText>
              <ThemedText style={styles.categoryDesc}>
                {cat.description}
              </ThemedText>
            </View>
          </View>
          <ThemedText style={styles.scoreText}>
            <Ionicons name="star" size={16} color="#F0B250" /> {cat.score}/10
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

function ExpandableList<T extends { key: string }>({
  data,
  initialCount,
  children,
}: {
  data: T[];
  initialCount: number;
  children: (item: T, index: number) => React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const toShow = expanded ? data : data.slice(0, initialCount);

  return (
    <View style={styles.expandable}>
      {toShow.map((item, index) => children(item, index))}
      {data.length > initialCount && (
        <Pressable onPress={() => setExpanded((e) => !e)}>
          <ThemedText style={styles.toggleText}>
            {expanded ? "Show Less" : "Show More"}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

function ExpandableText({ text, lines }: { text: string; lines: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <View style={styles.descriptionContainer}>
      <ThemedText
        numberOfLines={expanded ? undefined : lines}
        style={styles.description}
      >
        {text}
      </ThemedText>
      <Pressable onPress={() => setExpanded((e) => !e)}>
        <ThemedText style={styles.toggleText}>
          {expanded ? "Read Less" : "Read More"}
        </ThemedText>
      </Pressable>
    </View>
  );
}

function AmenitiesList({
  items,
}: {
  items: PropertyDetail["nearbyAmenities"];
}) {
  return (
    <View style={styles.amenitiesContainer}>
      <ThemedText style={styles.sectionTitle}>Nearby Amenities</ThemedText>
      {items.map((a, i) => (
        <React.Fragment key={a.name}>
          <View key={i} style={styles.amenityItem}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons
                name={a.iconName}
                size={24}
                color="#969696"
                style={{
                  backgroundColor: "#f2f2f2",
                  padding: 10,
                  marginRight: 10,
                  borderRadius: 5,
                }}
              />
              <View>
                <ThemedText style={styles.amenityName}>{a.name}</ThemedText>
                <ThemedText style={styles.ratingText}>
                  <Ionicons name="star" size={16} color="#FFD700" />
                  {a.rating} ({a.reviewsCount})
                </ThemedText>
              </View>
            </View>

            {a.openStatus && (
              <View style={styles.statusPill}>
                <ThemedText style={styles.statusPillText}>
                  {a.openStatus}
                </ThemedText>
              </View>
            )}
            <View style={styles.rating}>
              <ThemedText style={styles.amenityDistance}>
                {a.distanceKm} kM
              </ThemedText>
            </View>
          </View>
        </React.Fragment>
      ))}
    </View>
  );
}


function AddCommute({ label, score }: { label: string; score: number }) {
  return (
    <View style={styles.badgeContainer}>
      <Ionicons name="car-outline" size={24} color="#6B6B6B" style={{ marginRight: 10 }} />
      <ThemedText style={styles.badgeLabel}>Add a Commute</ThemedText>
    </View>
  );
}


function MarketSummary({ market }: { market: PropertyDetail["marketValue"] }) {
  
  function getMinMaxValues(data: Array<{ year: number; valueCr: number }>) {
  const values = data.map(d => d.valueCr);
  return {
    min: Math.min(...values),
    max: Math.max(...values)
  };
}
  
  return (
    <View style={styles.marketContainer}>
      <View style={styles.marketCard}>
        <Ionicons
          name='stats-chart-outline'
          size={16}
          color="#969696"
          style={{
            backgroundColor: "#f2f2f2",
            padding: 5,
            marginRight: 0,
            borderRadius: 50,
          }}
        />
        <ThemedText style={styles.marketValue}>
          {" "}
          {market.percent5yr}% in last 5 years
        </ThemedText>
      </View>
      <View style={styles.marketCard}>
        <ThemedText style={styles.marketLabel}>PG Estimate</ThemedText>
        <ThemedText style={styles.marketValue}>
          {market.pgEstimate} Cr
        </ThemedText>
      </View>
      <View style={styles.marketCard}>
        <ThemedText style={styles.marketLabel}>YoY Growth</ThemedText>
        <ThemedText style={styles.marketValue}>
          {market.priceGrowthYoY}
        </ThemedText>
      </View>
    </View>
  );
}

function AgentCard({ agent }: { agent: PropertyDetail["agent"] }) {
  return (
    <View style={styles.agentCard}>
      {agent.avatarUrl && (
        <Image source={{ uri: agent.avatarUrl }} style={styles.agentAvatar} />
      )}
      <View>
        <ThemedText style={styles.agentName}>{agent.name}</ThemedText>
        <ThemedText style={styles.agentSince}>
          Member since {agent.memberSince}
        </ThemedText>
      </View>
    </View>
  );
}

/** Styles **/
/*************  ✨ Windsurf Command 🌟  *************/
  
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f0f0" },
  content: { padding: 20, paddingBottom: 80 },
  galleryContainer: { position: "relative", padding: 15 },
  galleryImage: {
    width: 250,
    height: 250,
  },
  productImage: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },
  productSmallImagesContainer: {
    width: '100%',
    flexDirection: "row",
    justifyContent: "space-between",
  },
  productSmallImages: {
    width: '32%',
    height: 100,
    borderRadius: 10,
  },
  photosCount: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 20,
  },
  photosCountText: { color: "#fff", fontSize: 12 },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 8, display: "none" },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: { fontSize: 24, fontWeight: "700", color: "#000", marginRight: 10 },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    padding: 5,
    borderRadius: 15,
  },
  verifiedText: {
    color: "#2E8B57",
    marginLeft: 5,
    fontSize: 12,
    fontWeight: "700",
  },
  location: { fontSize: 16, color: "#666", marginTop: 5 },
  specsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  specItem: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "left",
    backgroundColor: "#ffffff",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 72,
  },
  specText: { marginTop: 4, fontSize: 16, fontWeight: "500", paddingLeft: 4 },
  specSubtext: { fontSize: 12, color: "#666", display: "none" },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  scoresContainer: {
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: "#ffffff",
  },
  scoreHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  overallScore: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D1FAE5",
    padding: 5,
    borderRadius: 40,
  },
  scoreNumber: { fontSize: 16, color: "#2E8B57" },
  scoreMax: { fontSize: 16, color: "#2E8B57" },
  categoryScore: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  propertiesScore: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    flex: 1,
  },
  categoryLabel: { display: "flex", flexDirection: "column", flex: 2 },
  categoryName: { fontSize: 14, fontWeight: "700" },
  categoryDesc: { fontSize: 12, color: "#666" },
  scoreBar: {
    flex: 3,
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    marginHorizontal: 10,
    display: "none",
  },
  scoreProgress: {
    height: "100%",
    backgroundColor: "#2E8B57",
    borderRadius: 4,
  },

  scoreText: { flex: 1, textAlign: "right", fontSize: 16 },
  expandable: { marginBottom: 20 },
  toggleText: {
    color: "#000000",
    marginTop: 8,
    fontWeight: "500",
    textAlign: "left",
  },
  featureItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  rowEven: {
    backgroundColor: "#f9f9f9",
  },
  rowOdd: {
    backgroundColor: "#ffffff",
  },
  featureKey: { fontSize: 14, color: "#333" },
  featureValue: { fontSize: 14, fontWeight: "500" },
  descriptionContainer: {
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
    textAlign: "left",
  },
  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },
  badgeLabel: { fontSize: 16, marginRight: 10, color: "#6B6B6B" },
  badgeScoreText: { fontSize: 14, fontWeight: "500", color: "#2E8B57" },
  amenitiesContainer: {
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },
  amenityItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  amenityName: { fontSize: 14, fontWeight: "600", color: "#666666" },
  amenityDistance: { fontSize: 16, color: "#666666" },
  rating: { flexDirection: "row", alignItems: "center" },
  ratingText: { fontSize: 14, marginLeft: 4, color: "#666666" },
  statusPill: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusPillText: { fontSize: 12, color: "#2E8B57" },
  commuteButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    marginBottom: 20,
  },
  commuteText: { marginLeft: 8, fontSize: 16, fontWeight: "500" },
  marketContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  marketCard: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
    padding: 2,
    gap: 2,
  },
  marketLabel: {
    fontSize: 16,
    color: "#6B6B6B",
    fontWeight: "400",
  },
  marketValue: { fontSize: 16, fontWeight: "700", color: "#6B6B6B" },
  sparklineContainer: { alignItems: "center", marginBottom: 20 },
  agentCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    marginBottom: 20,
  },
  agentAvatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  agentName: { fontSize: 16, fontWeight: "600" },
  agentSince: { fontSize: 12, color: "#000000" },
  similarContainer: { marginBottom: 20 },
  similarCard: {
    width: 140,
    marginRight: 12,
    borderRadius: 8,
    overflow: "hidden",
  },
  similarImage: { width: "100%", height: 80 },
  similarTitle: { fontSize: 14, marginTop: 4 },
  similarPrice: { fontSize: 12, color: "#2E8B57" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    paddingVertical: 10,
  },
  bottomBarAction: { flex: 1, alignItems: "center" },
  featuresContainer: {
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },
  marketSection: {
    marginBottom: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },
   graphContainer: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 20,
  },
  expandableContainer: {
    marginBottom: 20,
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
  },
  readMoreText: {
    color: "#2E8B57",
    marginTop: 8,
    fontWeight: "500",
  },
  marketSummaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  mainText: {
    fontSize: 20,
    color: 'black',
  },
});
