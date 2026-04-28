import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AuthSelectionScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ArogyaNet</Text>
      <Text style={styles.subtitle}>Choose how you want to continue</Text>

      <View style={styles.buttonContainer}>
        <Pressable
          onPress={() => router.push("/auth/register")}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>New User</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/auth/login")}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Existing User</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => router.push("/")}>
        <Text style={styles.backLink}>← Back to Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "#F7FAFB",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F3B1A",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#5A7D62",
    marginBottom: 40,
  },
  buttonContainer: {
    width: "100%",
    gap: 12,
    marginBottom: 40,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#1B5E20",
    borderRadius: 12,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  backLink: {
    color: "#1B5E20",
    fontSize: 14,
    fontWeight: "500",
  },
});
