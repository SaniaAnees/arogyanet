import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/* ============================================================================
   DESIGN TOKENS - Production Design System
   ============================================================================ */
const tokens = {
  colors: {
    primary: "#1B5E20",
    primaryLight: "#66BB6A",
    primaryDark: "#0F3B1A",
    accent: "#3A8C3F",
    background: {
      light: "#EBF5F0",
      lighter: "#F7FAFB",
    },
    text: {
      primary: "#0F3B1A",
      secondary: "#5A7D62",
      muted: "#8A9B91",
    },
    surface: {
      white: "#FFFFFF",
      light: "rgba(255, 255, 255, 0.8)",
      lighter: "rgba(255, 255, 255, 0.4)",
    },
    border: "rgba(27, 94, 32, 0.1)",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },
  radius: {
    sm: 12,
    md: 16,
    lg: 24,
    xl: 28,
  },
  shadow: {
    light: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 2,
    },
    medium: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 4,
    },
  },
  typography: {
    title: {
      fontSize: 48,
      fontWeight: "800",
      letterSpacing: -0.5,
      lineHeight: 56,
    },
    tagline: {
      fontSize: 15,
      fontWeight: "500",
      letterSpacing: 0.3,
      lineHeight: 24,
    },
    label: {
      fontSize: 13,
      fontWeight: "700",
      letterSpacing: 0,
    },
    button: {
      fontSize: 18,
      fontWeight: "800",
      letterSpacing: 0.5,
      textTransform: "uppercase",
    },
  },
};

/* ============================================================================
   REUSABLE COMPONENTS
   ============================================================================ */

// Icon Bubble Container
const IconBubble = ({ children, style }) => (
  <View style={[localStyles.iconBubble, style]}>{children}</View>
);

// Feature Card Component
const FeatureCard = ({ label, icon }) => (
  <View style={localStyles.featureCard}>
    <View style={localStyles.featureIconContainer}>{icon}</View>
    <Text style={localStyles.featureLabel}>{label}</Text>
  </View>
);

// Primary Button Component
const PrimaryButton = ({ onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      localStyles.button,
      pressed && localStyles.buttonPressed,
    ]}
  >
    <LinearGradient
      colors={[tokens.colors.primary, tokens.colors.primaryDark]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={localStyles.buttonGradient}
    >
      <Text style={localStyles.buttonText}>Get Started</Text>
    </LinearGradient>
  </Pressable>
);

/* ============================================================================
   ICON COMPONENTS
   ============================================================================ */

const ShieldIcon = () => (
  <View
    style={{
      width: 32,
      height: 38,
      borderWidth: 2.5,
      borderColor: tokens.colors.primary,
      borderRadius: 4,
      borderBottomLeftRadius: 10,
      borderBottomRightRadius: 10,
    }}
  />
);

const HeartIcon = () => (
  <View
    style={{
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: tokens.colors.primary,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    }}
  />
);

const PeopleIcon = () => (
  <View
    style={{
      width: 24,
      height: 20,
      backgroundColor: tokens.colors.primary,
      borderRadius: 12,
    }}
  />
);

/* ============================================================================
   ILLUSTRATION COMPONENT - Taj Mahal
   ============================================================================ */

const TajMahalIllustration = () => (
  <View style={localStyles.illustrationContainer}>
    <View style={localStyles.tajDome} />
    <View style={[localStyles.tajMinaret, { left: 20 }]} />
    <View style={[localStyles.tajMinaret, { right: 20 }]} />
    <View style={localStyles.tajBase} />
  </View>
);

/* ============================================================================
   MAIN SCREEN COMPONENT
   ============================================================================ */

export default function Index() {
  const router = useRouter();
  return (
    <LinearGradient
      colors={[
        tokens.colors.background.light,
        tokens.colors.background.lighter,
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={localStyles.screen}
    >
      {/* Subtle Background Glow */}
      <View style={localStyles.glowBg} />

      {/* Content Container */}
      <View style={localStyles.contentContainer}>
        {/* Hero Section */}
        <View style={localStyles.heroSection}>
          <IconBubble>
            <View style={localStyles.medicalCross}>
              <View style={localStyles.crossH} />
              <View style={localStyles.crossV} />
            </View>
          </IconBubble>
          <Text style={localStyles.title}>ArogyaNet</Text>
          <Text style={localStyles.tagline}>
            Har kadam swasthya ki aur, har jeevan behtar kal ki aur.
          </Text>
        </View>

        {/* Features Section */}
        <View style={localStyles.featuresContainer}>
          <FeatureCard label="Surakshit" icon={<ShieldIcon />} />
          <FeatureCard label="Swasth" icon={<HeartIcon />} />
          <FeatureCard label="Sabke liye" icon={<PeopleIcon />} />
        </View>

        {/* Illustration */}
        <TajMahalIllustration />
      </View>

      {/* CTA Button */}
      <View style={localStyles.buttonContainer}>
        <PrimaryButton onPress={() => router.push("/auth")} />
      </View>
    </LinearGradient>
  );
}

/* ============================================================================
   LOCAL STYLES - Production Design System
   ============================================================================ */

const localStyles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  glowBg: {
    position: "absolute",
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: "rgba(27, 94, 32, 0.04)",
    top: -150,
    left: "50%",
    marginLeft: -250,
  },

  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: tokens.spacing.lg,
    paddingTop: tokens.spacing.xxl,
    paddingBottom: tokens.spacing.lg,
  },

  /* HERO SECTION */
  heroSection: {
    alignItems: "center",
  },

  iconBubble: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: tokens.colors.surface.light,
    borderWidth: 1.5,
    borderColor: tokens.colors.border,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: tokens.spacing.xl,
    ...tokens.shadow.light,
  },

  medicalCross: {
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  crossH: {
    position: "absolute",
    width: 48,
    height: 14,
    backgroundColor: tokens.colors.primary,
    borderRadius: 7,
  },

  crossV: {
    position: "absolute",
    width: 14,
    height: 48,
    backgroundColor: tokens.colors.primary,
    borderRadius: 7,
  },

  title: {
    color: tokens.colors.text.primary,
    marginBottom: tokens.spacing.sm,
    textAlign: "center",
    ...tokens.typography.title,
  },

  tagline: {
    color: tokens.colors.text.secondary,
    paddingHorizontal: tokens.spacing.xl,
    textAlign: "center",
    ...tokens.typography.tagline,
  },

  /* FEATURES SECTION */
  featuresContainer: {
    flexDirection: "row",
    gap: tokens.spacing.md,
  },

  featureCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: tokens.spacing.lg,
    paddingHorizontal: tokens.spacing.sm,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.colors.surface.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow.light,
  },

  featureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: tokens.radius.sm,
    backgroundColor: "rgba(27, 94, 32, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: tokens.spacing.md,
  },

  featureLabel: {
    color: tokens.colors.text.primary,
    textAlign: "center",
    ...tokens.typography.label,
  },

  /* ILLUSTRATION */
  illustrationContainer: {
    height: 140,
    alignItems: "center",
    justifyContent: "flex-end",
  },

  tajDome: {
    width: 80,
    height: 60,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: tokens.colors.primaryLight,
    opacity: 0.35,
    marginBottom: 10,
  },

  tajMinaret: {
    position: "absolute",
    width: 12,
    height: 50,
    backgroundColor: tokens.colors.primaryLight,
    opacity: 0.28,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    bottom: 10,
  },

  tajBase: {
    position: "absolute",
    bottom: 0,
    width: 120,
    height: 10,
    backgroundColor: tokens.colors.primaryLight,
    opacity: 0.22,
    borderRadius: 5,
  },

  /* BUTTON SECTION */
  buttonContainer: {
    paddingHorizontal: tokens.spacing.lg,
    paddingBottom: tokens.spacing.xxl,
  },

  button: {
    borderRadius: tokens.radius.xl,
    overflow: "hidden",
    ...tokens.shadow.medium,
  },

  buttonGradient: {
    paddingVertical: tokens.spacing.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.9,
  },

  buttonText: {
    color: tokens.colors.surface.white,
    ...tokens.typography.button,
  },
});
