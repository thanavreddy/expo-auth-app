import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  useFonts,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F8FA" }}>
      <StatusBar style="dark" />

      <View
        style={{
          flex: 1,
          paddingTop: insets.top + 40,
          paddingBottom: insets.bottom + 40,
          paddingHorizontal: 24,
          justifyContent: "space-between",
        }}
      >
        {/* Header */}
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "#00454F",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 32,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 36,
                color: "#FFFFFF",
              }}
            >
              C
            </Text>
          </View>

          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 32,
              color: "#000000",
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Welcome
          </Text>

          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 16,
              color: "#7A8292",
              textAlign: "center",
              lineHeight: 24,
            }}
          >
            Sign in to your account or create{"\n"}a new one to get started
          </Text>
        </View>

        {/* Buttons */}
        <View style={{ gap: 16 }}>
          <TouchableOpacity
            onPress={() => router.push("/(auth)/login")}
            style={{
              backgroundColor: "#00454F",
              paddingVertical: 16,
              paddingHorizontal: 24,
              borderRadius: 12,
              alignItems: "center",
            }}
            activeOpacity={0.8}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              Sign In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/(auth)/signup")}
            style={{
              backgroundColor: "#FFFFFF",
              paddingVertical: 16,
              paddingHorizontal: 24,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#E4E8EC",
              alignItems: "center",
            }}
            activeOpacity={0.8}
          >
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#00454F",
              }}
            >
              Create Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
