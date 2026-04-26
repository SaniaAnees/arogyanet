/**
 * FULL SCREEN REBUILD PROMPT — DO NOT PATCH EXISTING UI
 *
 * Task: Build a complete React Native Expo landing screen from scratch
 * for a medical app called "ArogyaNet".
 *
 * STRICT RULES:
 * - Do NOT reuse existing layout logic
 * - Rebuild UI completely inside return()
 * - No navigation, no backend, UI only
 * - Use ONLY: View, Text, Image, Pressable, LinearGradient
 *
 * DESIGN GOAL:
 * Clean, modern healthcare onboarding screen with green theme (#1B5E20 family)
 *
 * SCREEN STRUCTURE:
 *
 * 1. Background
 * - Light green to white gradient
 * - Subtle India map watermark (low opacity, decorative)
 *
 * 2. Hero Section (centered)
 * - Medical icon (hands holding cross OR minimal cross icon)
 * - Title: "ArogyaNet" (bold, green, centered)
 * - Tagline:
 *   "Har kadam swasthya ki aur, har jeevan behtar kal ki aur."
 *
 * 3. Feature Row (horizontal, centered)
 * - 3 items:
 *   🛡️ Surakshit
 *   ❤️ Swasth
 *   👥 Sabke liye
 *
 * 4. Bottom Illustration
 * - Taj Mahal silhouette (minimal, soft green, decorative)
 *
 * 5. CTA Button (bottom)
 * - Text: "Get Started"
 * - Full width rounded button
 * - Dark green background (#1B5E20)
 * - White text
 *
 * STYLE GUIDELINES:
 * - modern UI / healthcare app aesthetic
 * - soft shadows, rounded corners
 * - proper spacing hierarchy
 * - centered alignment for hero section
 *
 * OUTPUT REQUIREMENT:
 * Return ONLY the complete JSX + styles needed inside this file.
 */

import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <LinearGradient
      colors={["#F1F8F5", "#E8F5E9"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      {/* Decorative Watermark - India Map */}
      <View style={styles.watermarkContainer}>
        <Text style={styles.watermark}>🇮🇳</Text>
      </View>

      {/* Full Screen Layout */}
      <View style={styles.mainContainer}>
        {/* Hero Section - Centered */}
        <View style={styles.heroSection}>
          {/* Medical Icon */}
          <View style={styles.iconWrapper}>
            <View style={styles.handsCross}>
              <Text style={styles.crossIcon}>✚</Text>
            </View>
          </View>

          {/* App Title */}
          <Text style={styles.appTitle}>ArogyaNet</Text>

          {/* Tagline */}
          <Text style={styles.taglineText}>
            Har kadam swasthya ki aur, har jeevan behtar kal ki aur.
          </Text>
        </View>

        {/* Feature Row - Horizontal Layout */}
        <View style={styles.featuresRow}>
          {/* Feature 1: Surakshit */}
          <View style={styles.featureBox}>
            <View style={styles.featureCircle}>
              <Text style={styles.featureEmoji}>🛡️</Text>
            </View>
            <Text style={styles.featureName}>Surakshit</Text>
          </View>

          {/* Feature 2: Swasth */}
          <View style={styles.featureBox}>
            <View style={styles.featureCircle}>
              <Text style={styles.featureEmoji}>❤️</Text>
            </View>
            <Text style={styles.featureName}>Swasth</Text>
          </View>

          {/* Feature 3: Sabke liye */}
          <View style={styles.featureBox}>
            <View style={styles.featureCircle}>
              <Text style={styles.featureEmoji}>👥</Text>
            </View>
            <Text style={styles.featureName}>Sabke liye</Text>
          </View>
        </View>

        {/* Taj Mahal Illustration */}
        <View style={styles.illustrationSection}>
          <View style={styles.tajMahalContainer}>
            {/* Central Dome */}
            <View style={styles.mainDome} />
            {/* Side Domes */}
            <View style={styles.sideDomes}>
              <View style={styles.sideDome} />
              <View style={styles.sideDome} />
            </View>
            {/* Base Structure */}
            <View style={styles.base} />
          </View>
        </View>
      </View>

      {/* CTA Button - Bottom Fixed */}
      <View style={styles.buttonArea}>
        <Pressable
          style={({ pressed }) => [
            styles.ctaButton,
            pressed && styles.ctaButtonPressed,
          ]}
          onPress={() => {
            /* Navigation will be added later */
          }}
        >
          <Text style={styles.buttonLabel}>Get Started</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  watermarkContainer: {
    position: "absolute",
    top: "15%",
    right: "5%",
    opacity: 0.06,
    zIndex: 0,
  },

  watermark: {
    fontSize: 180,
  },

  mainContainer: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    zIndex: 1,
  },

  /* HERO SECTION */
  heroSection: {
    alignItems: "center",
    marginTop: 20,
  },

  iconWrapper: {
    marginBottom: 24,
  },

  handsCross: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(27, 94, 32, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1B5E20",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  crossIcon: {
    fontSize: 48,
    color: "#1B5E20",
    fontWeight: "700",
  },

  appTitle: {
    fontSize: 44,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  taglineText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#2E7D32",
    textAlign: "center",
    paddingHorizontal: 10,
    fontWeight: "500",
    marginBottom: 30,
  },

  /* FEATURES ROW */
  featuresRow: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
    alignItems: "flex-start",
    marginVertical: 20,
  },

  featureBox: {
    alignItems: "center",
    flex: 1,
  },

  featureCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(27, 94, 32, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  featureEmoji: {
    fontSize: 32,
  },

  featureName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1B5E20",
    textAlign: "center",
  },

  /* ILLUSTRATION SECTION */
  illustrationSection: {
    height: 140,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    marginVertical: 20,
  },

  tajMahalContainer: {
    width: 140,
    height: 100,
    position: "relative",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  mainDome: {
    width: 70,
    height: 55,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    backgroundColor: "#4CAF50",
    opacity: 0.4,
    marginBottom: 8,
  },

  sideDomes: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    position: "absolute",
    bottom: 8,
  },

  sideDome: {
    width: 14,
    height: 45,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    backgroundColor: "#4CAF50",
    opacity: 0.35,
  },

  base: {
    width: "100%",
    height: 8,
    backgroundColor: "#4CAF50",
    opacity: 0.25,
    borderRadius: 4,
  },

  /* BUTTON AREA */
  buttonArea: {
    paddingHorizontal: 20,
    paddingBottom: 50,
    paddingTop: 20,
    width: "100%",
    alignItems: "center",
    zIndex: 2,
  },

  ctaButton: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: 30,
    backgroundColor: "#1B5E20",
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1B5E20",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },

  ctaButtonPressed: {
    backgroundColor: "#0D3817",
    shadowOpacity: 0.2,
  },

  buttonLabel: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  watermark: {
    position: "absolute",
    top: "20%",
    left: "10%",
    opacity: 0.08,
    zIndex: 0,
  },

  watermarkText: {
    fontSize: 200,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    zIndex: 1,
  },

  logoSection: {
    alignItems: "center",
    marginBottom: 40,
  },

  iconContainer: {
    marginBottom: 20,
  },

  medicalCross: {
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  crossH: {
    position: "absolute",
    width: 60,
    height: 18,
    backgroundColor: "#1B5E20",
    borderRadius: 9,
  },

  crossV: {
    position: "absolute",
    width: 18,
    height: 60,
    backgroundColor: "#1B5E20",
    borderRadius: 9,
  },

  appName: {
    fontSize: 42,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 12,
    letterSpacing: 0.5,
  },

  tagline: {
    fontSize: 14,
    textAlign: "center",
    color: "#2E7D32",
    marginBottom: 20,
    paddingHorizontal: 15,
    lineHeight: 21,
    fontWeight: "500",
  },

  featuresContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    marginBottom: 50,
    paddingHorizontal: 10,
  },

  featureItem: {
    alignItems: "center",
    flex: 1,
  },

  featureIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(27, 94, 32, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  featureIconText: {
    fontSize: 36,
  },

  featureLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1B5E20",
    textAlign: "center",
  },

  illustration: {
    height: 120,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 30,
  },

  tajMahal: {
    width: 120,
    height: 100,
    justifyContent: "flex-end",
    alignItems: "center",
    position: "relative",
  },

  dome: {
    width: 60,
    height: 50,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    backgroundColor: "#4CAF50",
    opacity: 0.4,
    marginBottom: 10,
  },

  minarets: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    position: "absolute",
    bottom: 0,
  },

  minaret: {
    width: 12,
    height: 70,
    backgroundColor: "#4CAF50",
    opacity: 0.3,
    borderRadius: 6,
  },

  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    alignItems: "center",
  },

  button: {
    backgroundColor: "#1B5E20",
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 30,
    width: "100%",
    alignItems: "center",
    shadowColor: "#1B5E20",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  buttonPressed: {
    backgroundColor: "#0D3817",
    opacity: 0.9,
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
