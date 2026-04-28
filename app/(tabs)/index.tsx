import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const capabilityCards = [
  {
    title: "Smart resource allocation",
    description:
      "Moves first-pass screening away from crowded desks and into a guided kiosk flow.",
    accent: "#1B5E20",
  },
  {
    title: "Doctor verified",
    description:
      "Keeps a licensed professional in the loop before any prescription is approved.",
    accent: "#2E7D32",
  },
  {
    title: "Emergency ready",
    description:
      "Surfaces blood group, allergies, and emergency contacts when time matters most.",
    accent: "#0F766E",
  },
];

const flowSteps = [
  {
    step: "01",
    title: "Kiosk intake",
    description:
      "Text or voice symptoms are captured in a clean, guided entry flow.",
  },
  {
    step: "02",
    title: "AI triage",
    description:
      "The model returns a structured preliminary report, not a final diagnosis.",
  },
  {
    step: "03",
    title: "Human review",
    description:
      "A doctor verifies the summary and approves or edits the prescription.",
  },
  {
    step: "04",
    title: "Secure handoff",
    description:
      "The approved prescription connects to identity and emergency records.",
  },
];

const sourceAnchors = [
  {
    label: "WHO",
    description: "Primary care access, digital health, and safety framing.",
  },
  {
    label: "MoHFW / ABDM",
    description: "Indian digital health identity and interoperability context.",
  },
  {
    label: "NFHS",
    description: "Public health access patterns and underserved-care evidence.",
  },
  {
    label: "Emergency care studies",
    description: "Fast retrieval of allergies and history in urgent response.",
  },
];

const guardrails = [
  "Simulated Aadhaar and pharmacy flows for demo safety.",
  "Human verification stays in the final prescription loop.",
  "No autonomous diagnosis claims in the abstract or pitch.",
];

export default function Index() {
  return (
    <LinearGradient
      colors={["#F6FBF7", "#EEF8F0", "#E4F2E9"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={["#0F4C2A", "#1B5E20", "#22713A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>Hackathon core</Text>
          </View>

          <Text style={styles.heroKicker}>
            Smart resource allocation • Rapid crisis response
          </Text>
          <Text style={styles.heroTitle}>ArogyaNet</Text>
          <Text style={styles.heroCopy}>
            AI-assisted kiosk intake, doctor-verified prescriptions, secure patient identity,
            and emergency-ready health data.
          </Text>

          <View style={styles.heroPills}>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillText}>AI triage</Text>
            </View>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillText}>Doctor review</Text>
            </View>
            <View style={styles.heroPill}>
              <Text style={styles.heroPillText}>Emergency profile</Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <Pressable
              style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
              onPress={() => {}}
            >
              <Text style={styles.primaryButtonText}>Prototype flow</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.secondaryButton,
                pressed && styles.secondaryButtonPressed,
              ]}
              onPress={() => {}}
            >
              <Text style={styles.secondaryButtonText}>System map</Text>
            </Pressable>
          </View>
        </LinearGradient>

        <SectionHeader
          eyebrow="Why this wins"
          title="A focused demo for judges"
          description="The product story stays centered on access, speed, and safe clinical handoff."
        />

        <View style={styles.cardGrid}>
          {capabilityCards.map((card) => (
            <View key={card.title} style={styles.capabilityCard}>
              <View style={[styles.accentBar, { backgroundColor: card.accent }]} />
              <Text style={styles.capabilityTitle}>{card.title}</Text>
              <Text style={styles.capabilityDescription}>{card.description}</Text>
            </View>
          ))}
        </View>

        <SectionHeader
          eyebrow="Demo path"
          title="How the system behaves"
          description="Each step maps to a visible demo artifact instead of a vague claim."
        />

        <View style={styles.timeline}>
          {flowSteps.map((step, index) => (
            <View key={step.step} style={styles.timelineRow}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>{step.step}</Text>
              </View>

              <View style={styles.stepBody}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>

              {index < flowSteps.length - 1 ? <View style={styles.timelineConnector} /> : null}
            </View>
          ))}
        </View>

        <SectionHeader
          eyebrow="Guardrails"
          title="What we will not overclaim"
          description="The prototype stays credible by simulating sensitive integrations instead of pretending they are live."
        />

        <View style={styles.guardrailCard}>
          {guardrails.map((item) => (
            <View key={item} style={styles.guardrailRow}>
              <View style={styles.guardrailDot} />
              <Text style={styles.guardrailText}>{item}</Text>
            </View>
          ))}
        </View>

        <SectionHeader
          eyebrow="Research spine"
          title="Sources that justify the pitch"
          description="The abstract should be backed by public-health and digital-health references, not guesses."
        />

        <View style={styles.sourceGrid}>
          {sourceAnchors.map((item) => (
            <View key={item.label} style={styles.sourceCard}>
              <Text style={styles.sourceLabel}>{item.label}</Text>
              <Text style={styles.sourceDescription}>{item.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>Build target</Text>
          <Text style={styles.footerCopy}>
            Prototype intake, triage summary, doctor review, secure profile, and emergency data
            retrieval in one polished flow.
          </Text>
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
    top: -120,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 120,
    backgroundColor: "rgba(31, 122, 61, 0.12)",
  },
  glowBottom: {
    position: "absolute",
    bottom: 60,
    left: -90,
    width: 180,
    height: 180,
    borderRadius: 120,
    backgroundColor: "rgba(15, 118, 110, 0.08)",
  },
  heroCard: {
    borderRadius: 32,
    padding: 20,
    shadowColor: "#0E3B22",
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderColor: "rgba(255, 255, 255, 0.24)",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 14,
  },
  heroBadgeText: {
    color: "#F4FFF7",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  heroKicker: {
    color: "#D5F1DB",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  heroTitle: {
    marginTop: 10,
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  heroCopy: {
    marginTop: 10,
    color: "#ECF9EF",
    fontSize: 15,
    lineHeight: 22,
  },
  heroPills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 18,
  },
  heroPill: {
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    borderColor: "rgba(255, 255, 255, 0.18)",
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  heroPillText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 18,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#F3FFF6",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonPressed: {
    opacity: 0.88,
  },
  primaryButtonText: {
    color: "#14532D",
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderColor: "rgba(255, 255, 255, 0.24)",
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  secondaryButtonPressed: {
    opacity: 0.9,
  },
  secondaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  sectionHeader: {
    marginTop: 2,
    gap: 6,
  },
  sectionEyebrow: {
    color: "#2F6F44",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  sectionTitle: {
    color: "#123B24",
    fontSize: 24,
    fontWeight: "800",
  },
  sectionDescription: {
    color: "#4D6A57",
    fontSize: 14,
    lineHeight: 20,
  },
  cardGrid: {
    gap: 12,
  },
  capabilityCard: {
    backgroundColor: "rgba(255, 255, 255, 0.88)",
    borderColor: "rgba(20, 83, 45, 0.08)",
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    shadowColor: "#0E3B22",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  accentBar: {
    width: 42,
    height: 5,
    borderRadius: 999,
    marginBottom: 12,
  },
  capabilityTitle: {
    color: "#163C26",
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 6,
  },
  capabilityDescription: {
    color: "#54705E",
    fontSize: 13,
    lineHeight: 19,
  },
  timeline: {
    gap: 12,
  },
  timelineRow: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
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
  stepBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#E4F4E9",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  stepBadgeText: {
    color: "#1B5E20",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  stepBody: {
    gap: 6,
  },
  stepTitle: {
    color: "#163C26",
    fontSize: 16,
    fontWeight: "800",
  },
  stepDescription: {
    color: "#58715F",
    fontSize: 13,
    lineHeight: 19,
  },
  timelineConnector: {
    height: 12,
    width: 2,
    marginTop: 14,
    marginLeft: 9,
    backgroundColor: "rgba(27, 94, 32, 0.16)",
  },
  guardrailCard: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderColor: "rgba(20, 83, 45, 0.08)",
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    gap: 12,
  },
  guardrailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  guardrailDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "#1B5E20",
    marginTop: 4,
  },
  guardrailText: {
    flex: 1,
    color: "#466054",
    fontSize: 13,
    lineHeight: 19,
  },
  sourceGrid: {
    gap: 12,
  },
  sourceCard: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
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
  footerCard: {
    backgroundColor: "#143B24",
    borderRadius: 24,
    padding: 18,
    gap: 8,
    marginTop: 2,
  },
  footerTitle: {
    color: "#E8F8ED",
    fontSize: 16,
    fontWeight: "800",
  },
  footerCopy: {
    color: "#CFE7D6",
    fontSize: 13,
    lineHeight: 19,
  },
});