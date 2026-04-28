import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/* ============================================================================
   DESIGN TOKENS
   ============================================================================ */
const tokens = {
  colors: {
    primary: "#1B5E20",
    primaryDark: "#0F3B1A",
    primaryLight: "#66BB6A",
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
    lg: 20,
    xl: 24,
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
      fontSize: 42,
      fontWeight: "800",
      letterSpacing: -0.5,
      lineHeight: 50,
    },
    subtitle: {
      fontSize: 16,
      fontWeight: "500",
      letterSpacing: 0.3,
      lineHeight: 24,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "700",
      letterSpacing: 0,
      lineHeight: 24,
    },
    cardDesc: {
      fontSize: 13,
      fontWeight: "400",
      letterSpacing: 0.2,
      lineHeight: 18,
    },
  },
};

/* ============================================================================
   ICON COMPONENTS
   ============================================================================ */

const NewUserIcon = () => (
  <View style={styles.iconContainer}>
    {/* Plus symbol */}
    <View style={styles.plusH} />
    <View style={styles.plusV} />
  </View>
);

const ExistingUserIcon = () => (
  <View style={styles.iconContainer}>
    {/* Key symbol - circular head */}
    <View style={styles.keyHead} />
    {/* Key shaft */}
    <View style={styles.keyShaft} />
  </View>
);

/* ============================================================================
   USER TYPE CARD COMPONENT
   ============================================================================ */

const UserTypeCard = ({ title, description, icon, onPress }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.cardPressable,
      pressed && styles.cardPressed,
    ]}
  >
    <View style={styles.cardContainer}>
      <View style={styles.cardContent}>
        <View style={styles.cardIcon}>{icon}</View>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <View style={styles.cardArrow}>
        <View style={styles.arrowLine} />
      </View>
    </View>
  </Pressable>
);

/* ============================================================================
   MAIN SCREEN COMPONENT
   ============================================================================ */

export default function ChooseUserType() {
  const router = useRouter();

  const handleNewUser = () => {
    router.push("/auth/register");
  };

  const handleExistingUser = () => {
    router.push("/auth/login");
  };

  return (
    <LinearGradient
      colors={[
        tokens.colors.background.light,
        tokens.colors.background.lighter,
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.screen}
    >
      {/* Subtle Background Glow */}
      <View style={styles.glowBg} />

      {/* Header Section */}
      <View style={styles.headerSection}>
        <Pressable
          onPress={() => router.push("/")}
          style={styles.backButtonContainer}
        >
          <Text style={styles.backButton}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Welcome to ArogyaNet</Text>
        <Text style={styles.subtitle}>Choose how you want to continue</Text>
      </View>

      {/* Cards Section */}
      <View style={styles.cardsSection}>
        <UserTypeCard
          title="New User"
          description="Create your health profile"
          icon={<NewUserIcon />}
          onPress={handleNewUser}
        />

        <UserTypeCard
          title="Existing User"
          description="Login with your PIN"
          icon={<ExistingUserIcon />}
          onPress={handleExistingUser}
        />
      </View>

      {/* Footer Spacing */}
      <View style={styles.footerSpace} />
    </LinearGradient>
  );
}

/* ============================================================================
   LOCAL STYLES
   ============================================================================ */

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  glowBg: {
    position: "absolute",
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: "rgba(27, 94, 32, 0.04)",
    top: -100,
    left: "50%",
    marginLeft: -250,
  },

  /* HEADER */
  headerSection: {
    paddingHorizontal: tokens.spacing.lg,
    paddingTop: tokens.spacing.xl,
    paddingBottom: tokens.spacing.xxl,
    alignItems: "flex-start",
  },

  backButtonContainer: {
    marginBottom: tokens.spacing.lg,
    alignSelf: "flex-start",
  },

  backButton: {
    color: tokens.colors.primary,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.2,
  },

  title: {
    color: tokens.colors.text.primary,
    marginBottom: tokens.spacing.sm,
    textAlign: "center",
    ...tokens.typography.title,
  },

  subtitle: {
    color: tokens.colors.text.secondary,
    textAlign: "center",
    ...tokens.typography.subtitle,
  },

  /* ICON STYLES */
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(27, 94, 32, 0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: tokens.spacing.lg,
  },

  // Plus icon
  plusH: {
    position: "absolute",
    width: 32,
    height: 6,
    backgroundColor: tokens.colors.primary,
    borderRadius: 3,
  },

  plusV: {
    position: "absolute",
    width: 6,
    height: 32,
    backgroundColor: tokens.colors.primary,
    borderRadius: 3,
  },

  // Key icon
  keyHead: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2.5,
    borderColor: tokens.colors.primary,
    left: 2,
  },

  keyShaft: {
    position: "absolute",
    width: 20,
    height: 6,
    backgroundColor: tokens.colors.primary,
    borderRadius: 3,
    right: 4,
    bottom: 10,
  },

  /* CARDS SECTION */
  cardsSection: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: tokens.spacing.lg,
    gap: tokens.spacing.lg,
  },

  cardPressable: {
    borderRadius: tokens.radius.xl,
    overflow: "hidden",
  },

  cardPressed: {
    opacity: 0.85,
  },

  cardContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: tokens.spacing.xl,
    paddingHorizontal: tokens.spacing.xl,
    backgroundColor: tokens.colors.surface.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.xl,
    ...tokens.shadow.medium,
  },

  cardContent: {
    flex: 1,
    alignItems: "center",
  },

  cardIcon: {
    marginBottom: tokens.spacing.md,
  },

  cardTitle: {
    color: tokens.colors.text.primary,
    marginBottom: tokens.spacing.xs,
    textAlign: "center",
    ...tokens.typography.cardTitle,
  },

  cardDescription: {
    color: tokens.colors.text.secondary,
    textAlign: "center",
    ...tokens.typography.cardDesc,
  },

  cardArrow: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: tokens.spacing.lg,
  },

  arrowLine: {
    width: 12,
    height: 2.5,
    backgroundColor: tokens.colors.primary,
    borderRadius: 1.25,
  },

  /* FOOTER */
  footerSpace: {
    height: tokens.spacing.xxl,
  },
});
