import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { signUp, verifyEmail } from "@/utils/clerk/api";
import { useClerkAuth } from "@/utils/clerk/store";

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const setUser = useClerkAuth((state) => state.setUser);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [signUpId, setSignUpId] = useState("");

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const handleSignUp = useCallback(async () => {
    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    setError("");

    const result = await signUp(email, password, firstName, lastName);

    if (result.success) {
      setSignUpId(result.signUpId);
      setPendingVerification(true);
      Alert.alert("Success", "Please check your email for a verification code");
    } else {
      setError(result.error || "Sign up failed");
      Alert.alert("Error", result.error || "Sign up failed");
    }

    setLoading(false);
  }, [firstName, lastName, email, password]);

  const handleVerify = useCallback(async () => {
    if (!verificationCode) {
      setError("Please enter the verification code");
      return;
    }

    setLoading(true);
    setError("");

    const result = await verifyEmail(signUpId, verificationCode);

    if (result.success) {
      setUser(result.user);
      router.replace("/(app)/home");
    } else {
      setError(result.error || "Verification failed");
      Alert.alert("Error", result.error || "Verification failed");
    }

    setLoading(false);
  }, [verificationCode, signUpId, setUser, router]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F8FA" }}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ marginBottom: 32 }}>
          <TouchableOpacity
            onPress={() => {
              if (pendingVerification) {
                setPendingVerification(false);
              } else {
                router.back();
              }
            }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E4E8EC",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
            }}
            activeOpacity={0.7}
          >
            <ChevronLeft size={24} color="#000000" />
          </TouchableOpacity>

          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 28,
              color: "#000000",
              marginBottom: 8,
            }}
          >
            {pendingVerification ? "Verify Email" : "Create Account"}
          </Text>

          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 16,
              color: "#7A8292",
              lineHeight: 24,
            }}
          >
            {pendingVerification
              ? "Enter the verification code sent to your email"
              : "Please fill in the details to create your account"}
          </Text>
        </View>

        {/* Form */}
        {!pendingVerification ? (
          <View style={{ gap: 20, flex: 1 }}>
            {/* First Name Input */}
            <View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: "#000000",
                  marginBottom: 8,
                }}
              >
                First Name
              </Text>
              <TextInput
                value={firstName}
                onChangeText={setFirstName}
                placeholder="Enter your first name"
                placeholderTextColor="#9AA1AD"
                autoCapitalize="words"
                autoComplete="given-name"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderWidth: 1,
                  borderColor: "#E4E8EC",
                  borderRadius: 12,
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  fontFamily: "Inter_400Regular",
                  fontSize: 16,
                  color: "#000000",
                }}
              />
            </View>

            {/* Last Name Input */}
            <View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: "#000000",
                  marginBottom: 8,
                }}
              >
                Last Name
              </Text>
              <TextInput
                value={lastName}
                onChangeText={setLastName}
                placeholder="Enter your last name"
                placeholderTextColor="#9AA1AD"
                autoCapitalize="words"
                autoComplete="family-name"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderWidth: 1,
                  borderColor: "#E4E8EC",
                  borderRadius: 12,
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  fontFamily: "Inter_400Regular",
                  fontSize: 16,
                  color: "#000000",
                }}
              />
            </View>

            {/* Email Input */}
            <View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: "#000000",
                  marginBottom: 8,
                }}
              >
                Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor="#9AA1AD"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderWidth: 1,
                  borderColor: "#E4E8EC",
                  borderRadius: 12,
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  fontFamily: "Inter_400Regular",
                  fontSize: 16,
                  color: "#000000",
                }}
              />
            </View>

            {/* Password Input */}
            <View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: "#000000",
                  marginBottom: 8,
                }}
              >
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Create a password (min. 8 characters)"
                placeholderTextColor="#9AA1AD"
                secureTextEntry
                autoCapitalize="none"
                autoComplete="password-new"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderWidth: 1,
                  borderColor: "#E4E8EC",
                  borderRadius: 12,
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  fontFamily: "Inter_400Regular",
                  fontSize: 16,
                  color: "#000000",
                }}
              />
            </View>

            {/* Error Message */}
            {error ? (
              <View
                style={{
                  backgroundColor: "#FEE",
                  borderWidth: 1,
                  borderColor: "#FCC",
                  borderRadius: 8,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 14,
                    color: "#C00",
                  }}
                >
                  {error}
                </Text>
              </View>
            ) : null}
          </View>
        ) : (
          <View style={{ gap: 20, flex: 1 }}>
            {/* Verification Code Input */}
            <View>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 14,
                  color: "#000000",
                  marginBottom: 8,
                }}
              >
                Verification Code
              </Text>
              <TextInput
                value={verificationCode}
                onChangeText={setVerificationCode}
                placeholder="Enter 6-digit code"
                placeholderTextColor="#9AA1AD"
                keyboardType="number-pad"
                maxLength={6}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderWidth: 1,
                  borderColor: "#E4E8EC",
                  borderRadius: 12,
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  fontFamily: "Inter_400Regular",
                  fontSize: 16,
                  color: "#000000",
                  letterSpacing: 4,
                  textAlign: "center",
                }}
              />
            </View>

            {/* Error Message */}
            {error ? (
              <View
                style={{
                  backgroundColor: "#FEE",
                  borderWidth: 1,
                  borderColor: "#FCC",
                  borderRadius: 8,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_400Regular",
                    fontSize: 14,
                    color: "#C00",
                  }}
                >
                  {error}
                </Text>
              </View>
            ) : null}
          </View>
        )}

        {/* Action Button */}
        <View style={{ marginTop: 32 }}>
          <TouchableOpacity
            onPress={pendingVerification ? handleVerify : handleSignUp}
            disabled={loading}
            style={{
              backgroundColor: loading ? "#9AA1AD" : "#00454F",
              paddingVertical: 16,
              paddingHorizontal: 24,
              borderRadius: 12,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "center",
              gap: 8,
            }}
            activeOpacity={0.8}
          >
            {loading && <ActivityIndicator color="#FFFFFF" />}
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              {loading
                ? pendingVerification
                  ? "Verifying..."
                  : "Creating Account..."
                : pendingVerification
                  ? "Verify Email"
                  : "Create Account"}
            </Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          {!pendingVerification && (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 24,
                gap: 4,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: "#7A8292",
                }}
              >
                Already have an account?
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/(auth)/login")}
                activeOpacity={0.7}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 14,
                    color: "#00454F",
                  }}
                >
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
