import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const architectureFlow = [
  {
    step: "01",
    title: "Kiosk intake",
    description: "A patient enters symptoms through text or voice at the terminal.",
  },
  {
    step: "02",
    title: "AI triage",
    description: "The model converts raw symptoms into a structured preliminary report.",
  },
  {
    step: "03",
    title: "Doctor review",
    description: "A licensed professional validates the case and finalizes the prescription.",
  },
  {
    step: "04",
    title: "Identity + pharmacy handoff",
    description:
      "The approved outcome is linked to identity and a traceable medicine access flow.",
  },
  {
    step: "05",
    title: "Emergency profile retrieval",
    description:
      "Allergies, blood group, chronic conditions, and contacts are surfaced when needed.",
  },
];

const modules = [
  {
    title: "Kiosk intake",
    description: "Guided symptom capture, accessibility-first layout, and session creation.",
  },
  {
    title: "AI triage engine",
    description: "Preliminary symptom analysis that produces a structured report for review.",
  },
  {
    title: "Doctor verification",
    description: "Human approval, edits, and final prescription sign-off.",
  },
  {
    title: "Secure identity layer",
    description: "PIN-based access, patient lookup, and controlled record retrieval.",
  },
  {
    title: "Emergency profile",
    description: "Blood group, allergies, chronic conditions, and emergency contacts.",
  },
  {
    title: "Pharmacy handoff",
    description: "Simulated medicine pickup flow for the hackathon demo.",
  },
];

const sourceCards = [
  {
    label: "WHO",
    description: "Useful for framing access gaps, primary care, and digital health safety.",
  },
  {
    label: "MoHFW / ABDM",
    description: "Useful for India-specific digital health identity and interoperability context.",
  },
  {
    label: "NFHS",
    description: "Useful for showing access patterns, rural health needs, and service gaps.",
  },
  {
    label: "Emergency medicine literature",
    description: "Useful for supporting the emergency profile and rapid retrieval rationale.",
  },
];

const demoContract = [
  "The prototype simulates sensitive government or pharmacy integrations.",
  "The pitch should not claim autonomous diagnosis.",
  "A doctor remains the final clinical authority in the workflow.",
];

export default function Explore() {
  return (
    <LinearGradient
      colors={["#F7FBF7", "#EDF7F0", "#E5F2E8"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      <View style={styles.glowTop} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroBadge}>System map</Text>
          <Text style={styles.heroTitle}>ArogyaNet architecture</Text>
          <Text style={styles.heroCopy}>
            The build story is simple: intake, AI triage, human verification, secure identity,
            and emergency-ready retrieval.
          </Text>
        </View>

        <SectionHeader
          eyebrow="Data flow"
          title="From kiosk to care handoff"
          description="This is the visual backbone that makes the hackathon demo feel complete."
        />

        <View style={styles.timeline}>
          {architectureFlow.map((item, index) => (
            <View key={item.step} style={styles.timelineItem}>
              <View style={styles.stepMarker}>
                <Text style={styles.stepMarkerText}>{item.step}</Text>
              </View>

              <View style={styles.timelineBody}>
                <Text style={styles.timelineTitle}>{item.title}</Text>
                <Text style={styles.timelineDescription}>{item.description}</Text>
              </View>

              {index < architectureFlow.length - 1 ? <View style={styles.timelineLine} /> : null}
            </View>
          ))}
        </View>

        <SectionHeader
          eyebrow="MVP modules"
          title="What we actually build"
          description="The demo should show a tight surface area, not a sprawling hospital product."
        />

        <View style={styles.moduleGrid}>
          {modules.map((item) => (
            <View key={item.title} style={styles.moduleCard}>
              <Text style={styles.moduleTitle}>{item.title}</Text>
              <Text style={styles.moduleDescription}>{item.description}</Text>
            </View>
          ))}
        </View>

        <SectionHeader
          eyebrow="Research anchors"
          title="What sources should support the deck"
          description="Use public-health and digital-health references to justify the problem and scope."
        />

        <View style={styles.sourceGrid}>
          {sourceCards.map((item) => (
            <View key={item.label} style={styles.sourceCard}>
              <Text style={styles.sourceLabel}>{item.label}</Text>
              <Text style={styles.sourceDescription}>{item.description}</Text>
            </View>
          ))}
        </View>

        <SectionHeader
          eyebrow="Demo contract"
          title="What to say in the room"
          description="These lines keep the prototype credible and help judges understand the safety model."
        />

        <View style={styles.contractCard}>
          {demoContract.map((item) => (
            <View key={item} style={styles.contractRow}>
              <View style={styles.contractDot} />
              <Text style={styles.contractText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionEyebrow}>{eyebrow}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionDescription}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 28,
    gap: 18,
  },
  glowTop: {
    position: "absolute",
    top: -90,
    right: -70,
    width: 200,
    height: 200,
    borderRadius: 120,
    backgroundColor: "rgba(27, 94, 32, 0.1)",
  },
  heroCard: {
    borderRadius: 28,
    padding: 20,
    backgroundColor: "#133B24",
    shadowColor: "#0E3B22",
    shadowOpacity: 0.16,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderColor: "rgba(255, 255, 255, 0.18)",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: "#E9F8ED",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 8,
  },
  heroCopy: {
    color: "#D8EFDD",
    fontSize: 14,
    lineHeight: 21,
  },
  sectionHeader: {
    gap: 6,
  },
  sectionEyebrow: {
    color: "#31704A",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  sectionTitle: {
    color: "#123B24",
    fontSize: 22,
    fontWeight: "800",
  },
  sectionDescription: {
    color: "#516B58",
    fontSize: 14,
    lineHeight: 20,
  },
  timeline: {
    gap: 12,
  },
  timelineItem: {
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderColor: "rgba(20, 83, 45, 0.08)",
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    shadowColor: "#0E3B22",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  stepMarker: {
    alignSelf: "flex-start",
    backgroundColor: "#E4F4E9",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  stepMarkerText: {
    color: "#1B5E20",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  timelineBody: {
    gap: 6,
  },
  timelineTitle: {
    color: "#163C26",
    fontSize: 16,
    fontWeight: "800",
  },
  timelineDescription: {
    color: "#58715F",
    fontSize: 13,
    lineHeight: 19,
  },
  timelineLine: {
    height: 12,
    width: 2,
    marginTop: 14,
    marginLeft: 9,
    backgroundColor: "rgba(27, 94, 32, 0.16)",
  },
  moduleGrid: {
    gap: 12,
  },
  moduleCard: {
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderColor: "rgba(20, 83, 45, 0.08)",
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  moduleTitle: {
    color: "#163C26",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 6,
  },
  moduleDescription: {
    color: "#58715F",
    fontSize: 13,
    lineHeight: 19,
  },
  sourceGrid: {
    gap: 12,
  },
  sourceCard: {
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderColor: "rgba(20, 83, 45, 0.08)",
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  sourceLabel: {
    color: "#1B5E20",
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 6,
  },
  sourceDescription: {
    color: "#58715F",
    fontSize: 13,
    lineHeight: 19,
  },
  contractCard: {
    backgroundColor: "#143B24",
    borderRadius: 22,
    padding: 16,
    gap: 12,
  },
  contractRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  contractDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#90D0A1",
    marginTop: 4,
  },
  contractText: {
    flex: 1,
    color: "#D6ECDA",
    fontSize: 13,
    lineHeight: 19,
  },
});