import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async () => {
    console.log("LOGIN CLICKED");
    setErrorMsg("");

    const enteredPin = pin.trim();

    if (!/^\d{4}$/.test(enteredPin)) {
      setErrorMsg("Enter valid 4-digit PIN");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("pin", enteredPin)
        .maybeSingle();

      if (error) {
        console.log("ERROR:", error.message);
        setErrorMsg("Something went wrong");
        return;
      }

      if (!data) {
        console.log("No user found");
        setErrorMsg("Invalid PIN");
        return;
      }

      console.log("USER FOUND:", data);
      console.log("DATA", data);

      router.replace({
        pathname: "/dashboard",
        params: { user: JSON.stringify(data) },
      });

      setPin("");
    } catch (error) {
      console.log(
        "ERROR:",
        error instanceof Error ? error.message : String(error),
      );
      setErrorMsg("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>

        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Enter your 4-digit PIN</Text>

        {/* PIN Input */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter PIN"
            placeholderTextColor="#5A7D62"
            secureTextEntry
            keyboardType="numeric"
            maxLength={4}
            value={pin}
            onChangeText={setPin}
            style={styles.pinInput}
            editable={!loading}
          />
        </View>

        {/* Pin length indicator */}
        {pin.length > 0 && pin.length < 4 && (
          <Text style={styles.helperText}>
            PIN must be 4 digits ({pin.length}/4)
          </Text>
        )}

        {errorMsg ? (
          <Text style={{ color: "red", marginTop: 10 }}>{errorMsg}</Text>
        ) : null}

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          disabled={loading}
          style={({ pressed }) => [
            styles.loginButton,
            {
              opacity: !loading ? 1 : 0.5,
              backgroundColor: "#1B5E20",
            },
            pressed && !loading && styles.buttonPressed,
          ]}
        >
          <Text style={styles.loginButtonText}>
            {loading ? "Logging in..." : "Login"}
          </Text>
        </Pressable>

        {errorMsg === "Invalid PIN" ? (
          <View style={styles.errorActions}>
            <Pressable onPress={() => router.push("/auth/register")}>
              <Text style={styles.errorActionText}>
                Not an existing user? Create Account
              </Text>
            </Pressable>

            <Pressable onPress={() => router.push("/auth/reset-pin")}>
              <Text style={styles.errorActionText}>Forgot PIN?</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAFB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  content: {
    width: "100%",
  },

  backButton: {
    marginBottom: 30,
  },

  backButtonText: {
    color: "#1B5E20",
    fontSize: 14,
    fontWeight: "600",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0F3B1A",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#5A7D62",
    marginBottom: 30,
    fontWeight: "500",
  },

  inputContainer: {
    marginBottom: 12,
  },

  pinInput: {
    fontSize: 24,
    fontWeight: "600",
    color: "#0F3B1A",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(27, 94, 32, 0.1)",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    textAlign: "center",
    letterSpacing: 8,
  },

  helperText: {
    fontSize: 12,
    color: "#5A7D62",
    marginBottom: 24,
    fontStyle: "italic",
  },

  loginButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.85,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  errorActions: {
    marginTop: 10,
  },

  errorActionText: {
    color: "#1B5E20",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
  },
});
