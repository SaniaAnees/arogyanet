import { supabase } from "@/lib/supabase";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function ResetPinScreen() {
  const router = useRouter();
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [aadhaarImage, setAadhaarImage] = useState<string | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [newPin, setNewPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const pickAadhaarImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setAadhaarImage(result.assets[0].uri);
    }
  };

  const pickProfileImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleVerifyIdentity = async () => {
    setLoading(true);
    setVerified(false);
    setErrorMsg("");

    try {
      const test = await supabase.from("users").select("*");
      console.log("TEST QUERY:", test);

      if (test.error) {
        console.log("TEST QUERY ERROR:", test.error);
        setErrorMsg("Something went wrong");
        return;
      }

      const aadhaar = String(aadhaarNumber.trim());

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("aadhaar_number", aadhaar)
        .maybeSingle();

      console.log("VERIFY RESULT:", data, error);

      if (error) {
        console.log("VERIFY ERROR:", error);
        setErrorMsg("Something went wrong");
        return;
      }

      if (!data) {
        setErrorMsg("User not found");
        return;
      }

      setVerified(true);
      setErrorMsg("");
    } catch (error) {
      console.log(
        "RESET PIN VERIFY ERROR:",
        error instanceof Error ? error.message : String(error),
      );
      setErrorMsg("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePin = async () => {
    if (!verified) {
      setErrorMsg("Verify identity first");
      return;
    }

    if (!/^\d{4}$/.test(newPin.trim())) {
      setErrorMsg("Enter valid 4-digit PIN");
      return;
    }

    const aadhaar = String(aadhaarNumber.trim());

    setLoading(true);
    setErrorMsg("");

    try {
      const existingUser = await supabase
        .from("users")
        .select("*")
        .eq("aadhaar_number", aadhaar)
        .maybeSingle();

      console.log("EXISTING USER BEFORE UPDATE:", existingUser);

      if (existingUser.error) {
        console.log("EXISTING USER CHECK ERROR:", existingUser.error);
        setErrorMsg("Failed to update PIN");
        return;
      }

      if (!existingUser.data) {
        setErrorMsg("User not found");
        return;
      }

      const { error } = await supabase
        .from("users")
        .update({ pin: newPin.trim() })
        .eq("aadhaar_number", String(aadhaar));

      console.log("UPDATE RESULT:", null, error);

      if (error) {
        console.log("UPDATE ERROR DETAILS:", {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        });
        setErrorMsg("Failed to update PIN");
        return;
      }

      Alert.alert("PIN updated");
      router.replace("/dashboard");
    } catch (error) {
      console.log(
        "RESET PIN UPDATE ERROR:",
        error instanceof Error ? error.message : String(error),
      );
      setErrorMsg("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>Back</Text>
        </Pressable>
        <Text style={styles.title}>Reset PIN</Text>
        <Text style={styles.subtitle}>Verify your identity to reset your PIN</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Aadhaar Number</Text>
          <TextInput
            placeholder="Enter your 12-digit Aadhaar number"
            placeholderTextColor="#5A7D62"
            value={aadhaarNumber}
            onChangeText={setAadhaarNumber}
            keyboardType="numeric"
            maxLength={12}
            style={styles.input}
            editable={!loading}
          />
        </View>

        <View style={styles.uploadSection}>
          <Pressable style={styles.uploadButton} onPress={pickAadhaarImage} disabled={loading}>
            <Text style={styles.uploadButtonText}>
              {aadhaarImage ? "Aadhaar image selected" : "Upload Aadhaar image"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.uploadSection}>
          <Pressable style={styles.uploadButton} onPress={pickProfileImage} disabled={loading}>
            <Text style={styles.uploadButtonText}>
              {profileImage ? "Profile photo selected" : "Upload profile photo"}
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={handleVerifyIdentity}
          disabled={loading}
          style={({ pressed }) => [
            styles.primaryButton,
            loading && styles.buttonDisabled,
            pressed && !loading && styles.buttonPressed,
          ]}
        >
          <Text style={styles.primaryButtonText}>
            {loading && !verified ? "Verifying..." : "Verify Identity"}
          </Text>
        </Pressable>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

        {verified ? (
          <View style={styles.verifiedSection}>
            <Text style={styles.successText}>Verification complete</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>New PIN</Text>
              <TextInput
                placeholder="Enter new 4-digit PIN"
                placeholderTextColor="#5A7D62"
                value={newPin}
                onChangeText={setNewPin}
                secureTextEntry
                keyboardType="numeric"
                maxLength={4}
                style={styles.input}
                editable={!loading}
              />
            </View>

            <Pressable
              onPress={handleUpdatePin}
              disabled={loading}
              style={({ pressed }) => [
                styles.primaryButton,
                loading && styles.buttonDisabled,
                pressed && !loading && styles.buttonPressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>Update PIN</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F7FAFB",
  },

  contentContainer: {
    paddingBottom: 32,
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },

  backButton: {
    color: "#1B5E20",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 16,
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
    fontWeight: "500",
  },

  formContainer: {
    paddingHorizontal: 16,
  },

  fieldGroup: {
    marginBottom: 12,
  },

  fieldLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F3B1A",
    marginBottom: 8,
  },

  input: {
    fontSize: 16,
    fontWeight: "500",
    color: "#0F3B1A",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(27, 94, 32, 0.1)",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  uploadSection: {
    marginTop: 16,
    marginBottom: 8,
  },

  uploadButton: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: "#EBF5F0",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "rgba(27, 94, 32, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },

  uploadButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1B5E20",
  },

  primaryButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1B5E20",
    marginTop: 16,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  buttonPressed: {
    opacity: 0.85,
  },

  buttonDisabled: {
    opacity: 0.5,
  },

  errorText: {
    color: "red",
    marginTop: 10,
  },

  successText: {
    color: "#1B5E20",
    marginTop: 10,
    fontSize: 14,
    fontWeight: "600",
  },

  verifiedSection: {
    marginTop: 12,
  },
});
