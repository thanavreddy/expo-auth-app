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
import { signIn } from "@/utils/clerk/api";
import { useClerkAuth } from "@/utils/clerk/store";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const setUser = useClerkAuth((state) => state.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const handleSignIn = useCallback(async () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    const result = await signIn(email, password);

    if (result.success) {
      setUser(result.user);
      router.replace("/(app)/home");
    } else {
      setError(result.error || "Sign in failed");
      Alert.alert("Error", result.error || "Sign in failed");
    }

    setLoading(false);
  }, [email, password, setUser, router]);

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
            onPress={() => router.back()}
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
            Sign In
          </Text>

          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 16,
              color: "#7A8292",
              lineHeight: 24,
            }}
          >
            Welcome back! Please enter your details
          </Text>
        </View>

        {/* Form */}
        <View style={{ gap: 20, flex: 1 }}>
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
              placeholder="Enter your password"
              placeholderTextColor="#9AA1AD"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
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

        {/* Sign In Button */}
        <View style={{ marginTop: 32 }}>
          <TouchableOpacity
            onPress={handleSignIn}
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
              {loading ? "Signing In..." : "Sign In"}
            </Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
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
              Don't have an account?
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/(auth)/signup")}
              activeOpacity={0.7}
            >
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 14,
                  color: "#00454F",
                }}
              >
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
