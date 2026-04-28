import { supabase } from "@/lib/supabase";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

/* ============================================================================
   DESIGN TOKENS
   ============================================================================ */
const tokens = {
  colors: {
    primary: "#1B5E20",
    primaryDark: "#0F3B1A",
    background: {
      light: "#EBF5F0",
      lighter: "#F7FAFB",
    },
    text: {
      primary: "#0F3B1A",
      secondary: "#5A7D62",
    },
    surface: {
      white: "#FFFFFF",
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
    md: 12,
    lg: 16,
  },
};

/* ============================================================================
   MAIN COMPONENT
   ============================================================================ */

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [pin, setPin] = useState("");
  const [aadhaarImage, setAadhaarImage] = useState<string | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const isFormValid =
    name.trim().length > 0 &&
    phone.length >= 10 &&
    aadhaar.length >= 12 &&
    pin.length === 4;

  const pickAadhaarImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      console.log("[IMAGE PICKER] Aadhaar image selected");
      console.log("[IMAGE PICKER] Aadhaar image URI:", uri);
      setAadhaarImage(uri);
    } else {
      console.log("[IMAGE PICKER] Aadhaar image selection canceled");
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
      const uri = result.assets[0].uri;
      console.log("[IMAGE PICKER] Profile image selected");
      console.log("[IMAGE PICKER] Profile image URI:", uri);
      setProfileImage(uri);
    } else {
      console.log("[IMAGE PICKER] Profile image selection canceled");
    }
  };

  const uploadImage = async (
    uri: string,
    fileName: string,
  ): Promise<string | null> => {
    try {
      console.log("UPLOAD START:", uri);
      console.log("FileName:", fileName);

      // Validate URI
      if (!uri) {
        console.log("❌ [UPLOAD] Invalid URI - URI is empty");
        return null;
      }

      // Convert URI to blob
      console.log("[UPLOAD] Fetching image from URI...");
      const response = await fetch(uri);

      if (!response.ok) {
        console.log(`❌ [UPLOAD] Fetch failed with status ${response.status}`);
        return null;
      }

      const blob = await response.blob();
      console.log(`[UPLOAD] Blob created successfully`);
      console.log(`[UPLOAD] Blob size: ${blob.size} bytes`);
      console.log(`[UPLOAD] Blob type: ${blob.type}`);

      if (blob.size === 0) {
        console.log("❌ [UPLOAD] Blob is empty (0 bytes)");
        return null;
      }

      // Create unique filename with timestamp and original extension
      const timestamp = Date.now();
      const uniqueFileName = `${timestamp}-${fileName}`;

      console.log(`[UPLOAD] Generated unique filename: ${uniqueFileName}`);
      console.log("[UPLOAD] Bucket name: kyc-images");

      console.log("BEFORE UPLOAD CALL");
      console.log(
        "Supabase storage object:",
        supabase.storage ? "✓ Available" : "✗ Not available",
      );

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from("kyc-images")
        .upload(uniqueFileName, blob, {
          contentType: blob.type || "image/jpeg",
          upsert: false,
        });

      console.log("UPLOAD RESPONSE:", data);
      console.log("UPLOAD ERROR:", error?.message);

      if (error) {
        console.log("❌ [UPLOAD] Upload failed");
        console.log("Error name:", error.name);
        console.log("Error message:", error.message);
        console.log("Full error:", JSON.stringify(error));
        return null;
      }

      console.log("[UPLOAD] File uploaded successfully to storage");
      console.log("Uploaded file path:", data?.path);

      // Get public URL
      console.log("[UPLOAD] Generating public URL...");
      const { data: publicUrlData } = supabase.storage
        .from("kyc-images")
        .getPublicUrl(uniqueFileName);

      const publicUrl = publicUrlData.publicUrl;
      console.log("[UPLOAD] Public URL generated successfully");
      console.log("Public URL:", publicUrl);

      console.log("=== UPLOAD COMPLETE ===");
      return publicUrl;
    } catch (err) {
      console.log("❌ [UPLOAD] Exception occurred");
      console.log("Exception error:", err);
      if (err instanceof Error) {
        console.log("Error message:", err.message);
        console.log("Error stack:", err.stack);
      }
      return null;
    }
  };

  const handleCreateAccount = async () => {
    console.log("CREATE ACCOUNT CLICKED");

    if (!isFormValid) {
      console.log("FORM NOT VALID - Not calling insert");
      console.log("Form validation state:", {
        nameValid: name.trim().length > 0,
        phoneValid: phone.length >= 10,
        aadhaarValid: aadhaar.length >= 12,
        pinValid: pin.length === 4,
      });
      return;
    }

    try {
      console.log("=== IMAGE UPLOAD PIPELINE STARTING ===");
      console.log("Current state - aadhaarImage:", aadhaarImage);
      console.log("Current state - profileImage:", profileImage);

      // Upload Aadhaar image
      let aadhaarUrl: string | null = null;
      if (aadhaarImage) {
        console.log("[PIPELINE STEP 1] Starting Aadhaar image upload...");
        console.log("[PIPELINE STEP 1] Aadhaar image URI:", aadhaarImage);
        console.log("[PIPELINE STEP 1] Calling uploadImage() NOW");
        aadhaarUrl = await uploadImage(aadhaarImage, "aadhaar.jpg");
        console.log("[PIPELINE STEP 1] uploadImage() returned:", aadhaarUrl);
        if (!aadhaarUrl) {
          console.log(
            "⚠️  Aadhaar image upload failed, continuing without image URL",
          );
        } else {
          console.log("✅ Aadhaar image uploaded successfully");
        }
      } else {
        console.log("[PIPELINE STEP 1] No Aadhaar image selected, skipping");
      }

      // Upload Profile image
      let photoUrl: string | null = null;
      if (profileImage) {
        console.log("[PIPELINE STEP 2] Starting profile image upload...");
        console.log("[PIPELINE STEP 2] Profile image URI:", profileImage);
        console.log("[PIPELINE STEP 2] Calling uploadImage() NOW");
        photoUrl = await uploadImage(profileImage, "profile.jpg");
        console.log("[PIPELINE STEP 2] uploadImage() returned:", photoUrl);
        if (!photoUrl) {
          console.log(
            "⚠️  Profile image upload failed, continuing without image URL",
          );
        } else {
          console.log("✅ Profile image uploaded successfully");
        }
      } else {
        console.log("[PIPELINE STEP 2] No profile image selected, skipping");
      }

      console.log("[PIPELINE STEP 3] === IMAGE UPLOADS COMPLETE ===");
      console.log("[PIPELINE STEP 3] Final Aadhaar URL:", aadhaarUrl);
      console.log("[PIPELINE STEP 3] Final Photo URL:", photoUrl);

      // Prepare user data with image URLs
      const userData = {
        name: name.trim(),
        phone,
        aadhaar_number: aadhaar,
        pin,
        aadhaar_url: aadhaarUrl,
        photo_url: photoUrl,
      };

      console.log("=== BEFORE DATABASE INSERT ===");
      console.log("Full user data:", userData);
      console.log(
        "Supabase client:",
        supabase ? "✓ Initialized" : "✗ Not initialized",
      );

      // Insert into database
      const response = await supabase.from("users").insert([userData]).select();

      console.log("=== AFTER DATABASE INSERT ===");
      console.log("Response:", response);
      console.log("Response.data:", response.data);
      console.log("Response.error:", response.error);

      if (response.error) {
        console.log("❌ DATABASE INSERT ERROR OCCURRED");
        console.log("Error message:", response.error.message);
        console.log("Error code:", response.error.code);
        console.log("Error details:", JSON.stringify(response.error));
        alert(`Failed to create account: ${response.error.message}`);
        return;
      }

      console.log("✅ SUCCESS - User created with images");
      console.log("Inserted data:", response.data);
      alert("Account created successfully!");

      const createdUser = response.data?.[0];

      if (createdUser) {
        const dashboardUser = {
          name: createdUser.name,
          phone: createdUser.phone,
          aadhaar: createdUser.aadhaar_number,
          profileImage: createdUser.photo_url,
          aadhaarImage: createdUser.aadhaar_url,
        };

        setTimeout(() => {
          router.replace({
            pathname: "/dashboard",
            params: { user: JSON.stringify(dashboardUser) },
          });
        }, 800);
      }
    } catch (err) {
      console.log("❌ CATCH ERROR - Exception thrown");
      console.log("Error:", err);
      console.log(
        "Error message:",
        err instanceof Error ? err.message : String(err),
      );
      alert("An unexpected error occurred.");
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Create Your Profile</Text>
        <Text style={styles.subtitle}>Fill in your details to get started</Text>
      </View>

      {/* Form Section */}
      <View style={styles.formContainer}>
        {/* Name Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Full Name *</Text>
          <TextInput
            placeholder="Enter your full name"
            placeholderTextColor={tokens.colors.text.secondary}
            value={name}
            onChangeText={setName}
            style={styles.input}
            editable={true}
          />
        </View>

        {/* Phone Number Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Phone Number *</Text>
          <TextInput
            placeholder="Enter your 10-digit phone number"
            placeholderTextColor={tokens.colors.text.secondary}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            maxLength={10}
            style={styles.input}
            editable={true}
          />
          {phone.length > 0 && phone.length < 10 && (
            <Text style={styles.errorText}>Phone number must be 10 digits</Text>
          )}
        </View>

        {/* Aadhaar Number Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Aadhaar Number *</Text>
          <TextInput
            placeholder="Enter your 12-digit Aadhaar number"
            placeholderTextColor={tokens.colors.text.secondary}
            value={aadhaar}
            onChangeText={setAadhaar}
            keyboardType="numeric"
            maxLength={12}
            style={styles.input}
            editable={true}
          />
          {aadhaar.length > 0 && aadhaar.length < 12 && (
            <Text style={styles.errorText}>
              Aadhaar number must be 12 digits
            </Text>
          )}
        </View>

        {/* Create PIN Field */}
        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>Create PIN (4 digits) *</Text>
          <TextInput
            placeholder="Create a 4-digit PIN"
            placeholderTextColor={tokens.colors.text.secondary}
            value={pin}
            onChangeText={setPin}
            secureTextEntry
            keyboardType="numeric"
            maxLength={4}
            style={styles.input}
            editable={true}
          />
          {pin.length > 0 && pin.length < 4 && (
            <Text style={styles.errorText}>PIN must be 4 digits</Text>
          )}
        </View>

        {/* Aadhaar Upload Section */}
        <View style={styles.uploadSection}>
          <Text style={styles.uploadTitle}>Upload Aadhaar Document</Text>
          <Text style={styles.uploadSubtitle}>
            Click below to upload your Aadhaar document
          </Text>
          <Pressable
            style={styles.uploadPlaceholder}
            onPress={pickAadhaarImage}
          >
            <Text style={styles.uploadText}>
              {aadhaarImage ? "✓ Aadhaar Selected" : "📄 Choose Aadhaar File"}
            </Text>
          </Pressable>
          <Text style={styles.uploadHint}>
            (Backend integration coming soon)
          </Text>
        </View>

        {/* Photo Upload Section */}
        <View style={styles.uploadSection}>
          <Text style={styles.uploadTitle}>Upload Photo</Text>
          <Text style={styles.uploadSubtitle}>
            Upload a clear photo of yourself
          </Text>
          <Pressable
            style={styles.uploadPlaceholder}
            onPress={pickProfileImage}
          >
            <Text style={styles.uploadText}>
              {profileImage ? "✓ Photo Selected" : "📸 Choose Photo"}
            </Text>
          </Pressable>
          <Text style={styles.uploadHint}>
            (Backend integration coming soon)
          </Text>
        </View>
      </View>

      {/* Create Account Button */}
      <View style={styles.buttonContainer}>
        <Pressable
          onPress={handleCreateAccount}
          disabled={!isFormValid}
          style={({ pressed }) => [
            styles.createButton,
            {
              opacity: isFormValid ? 1 : 0.5,
              backgroundColor: isFormValid ? tokens.colors.primary : "#CCCCCC",
            },
            pressed && isFormValid && styles.buttonPressed,
          ]}
        >
          <Text style={styles.createButtonText}>Create Account</Text>
        </Pressable>
      </View>

      {/* Footer Spacing */}
      <View style={styles.footerSpace} />
    </ScrollView>
  );
}

/* ============================================================================
   STYLES
   ============================================================================ */

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.colors.background.lighter,
  },

  contentContainer: {
    paddingBottom: tokens.spacing.xxl,
  },

  header: {
    paddingHorizontal: tokens.spacing.lg,
    paddingTop: tokens.spacing.lg,
    paddingBottom: tokens.spacing.xl,
  },

  backButton: {
    color: tokens.colors.primary,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: tokens.spacing.lg,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: tokens.colors.text.primary,
    marginBottom: tokens.spacing.sm,
  },

  subtitle: {
    fontSize: 14,
    color: tokens.colors.text.secondary,
    fontWeight: "500",
  },

  formContainer: {
    paddingHorizontal: tokens.spacing.lg,
    gap: tokens.spacing.lg,
  },

  fieldGroup: {
    marginBottom: tokens.spacing.md,
  },

  fieldLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: tokens.colors.text.primary,
    marginBottom: tokens.spacing.sm,
  },

  input: {
    fontSize: 16,
    fontWeight: "500",
    color: tokens.colors.text.primary,
    backgroundColor: tokens.colors.surface.white,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.md,
    paddingVertical: tokens.spacing.md,
    paddingHorizontal: tokens.spacing.lg,
  },

  errorText: {
    fontSize: 12,
    color: "#E53935",
    marginTop: tokens.spacing.xs,
  },

  uploadSection: {
    marginTop: tokens.spacing.lg,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.lg,
    backgroundColor: tokens.colors.surface.white,
    borderRadius: tokens.radius.lg,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },

  uploadTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: tokens.colors.text.primary,
    marginBottom: tokens.spacing.sm,
  },

  uploadSubtitle: {
    fontSize: 13,
    color: tokens.colors.text.secondary,
    marginBottom: tokens.spacing.md,
  },

  uploadPlaceholder: {
    paddingVertical: tokens.spacing.lg,
    paddingHorizontal: tokens.spacing.md,
    backgroundColor: tokens.colors.background.light,
    borderRadius: tokens.radius.md,
    borderWidth: 2,
    borderColor: tokens.colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: tokens.spacing.sm,
  },

  uploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: tokens.colors.primary,
  },

  uploadHint: {
    fontSize: 12,
    color: tokens.colors.text.secondary,
    fontStyle: "italic",
  },

  buttonContainer: {
    paddingHorizontal: tokens.spacing.lg,
    paddingTop: tokens.spacing.xl,
  },

  createButton: {
    paddingVertical: tokens.spacing.lg,
    borderRadius: tokens.radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonPressed: {
    opacity: 0.85,
  },

  createButtonText: {
    color: tokens.colors.surface.white,
    fontSize: 18,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  footerSpace: {
    height: tokens.spacing.xxl,
  },
});
