import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function DashboardScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [userData, setUserData] = React.useState(null);

  React.useEffect(() => {
    // Parse user data from navigation params
    if (params.user) {
      try {
        const user = JSON.parse(params.user as string);
        setUserData(user);
      } catch (error) {
        console.log("ERROR:", "Failed to parse user data");
        Alert.alert("Error", "Failed to load user data");
        router.back();
      }
    }
  }, [params.user]);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", onPress: () => {}, style: "cancel" },
      {
        text: "Logout",
        onPress: () => {
          setUserData(null);
          router.push("/auth");
        },
        style: "destructive",
      },
    ]);
  };

  if (!userData) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.userName}>{userData.name}</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.profileCard}>
        {/* Profile Image */}
        {userData.profileImage && (
          <Image
            source={{ uri: userData.profileImage }}
            style={styles.profileImage}
          />
        )}

        {/* User Details */}
        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Name:</Text>
            <Text style={styles.value}>{userData.name}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Phone:</Text>
            <Text style={styles.value}>{userData.phone}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Aadhaar:</Text>
            <Text style={styles.value}>{userData.aadhaar}</Text>
          </View>
        </View>

        {/* Aadhaar Document Image */}
        {userData.aadhaarImage && (
          <View style={styles.documentSection}>
            <Text style={styles.documentLabel}>Aadhaar Document:</Text>
            <Image
              source={{ uri: userData.aadhaarImage }}
              style={styles.documentImage}
            />
          </View>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </Pressable>
      </View>

      <View style={styles.footerSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAFB",
  },

  contentContainer: {
    paddingBottom: 32,
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: "#1B5E20",
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  userName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  profileCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(27, 94, 32, 0.1)",
  },

  profileImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: "#EBF5F0",
  },

  detailsSection: {
    gap: 16,
    marginBottom: 20,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(27, 94, 32, 0.08)",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5A7D62",
  },

  value: {
    fontSize: 14,
    fontWeight: "500",
    color: "#0F3B1A",
  },

  documentSection: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(27, 94, 32, 0.08)",
  },

  documentLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5A7D62",
    marginBottom: 12,
  },

  documentImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    backgroundColor: "#EBF5F0",
  },

  buttonContainer: {
    paddingHorizontal: 20,
    marginTop: 24,
    gap: 12,
  },

  logoutButton: {
    paddingVertical: 16,
    backgroundColor: "#E53935",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.85,
  },

  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  loadingText: {
    fontSize: 16,
    color: "#5A7D62",
  },

  footerSpace: {
    height: 32,
  },
});
