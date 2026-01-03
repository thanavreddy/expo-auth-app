import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { User, Settings, LogOut } from "lucide-react-native";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { useClerkAuth } from "@/utils/clerk/store";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const user = useClerkAuth((state) => state.user);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const displayName = user?.first_name
    ? `${user.first_name} ${user.last_name || ""}`.trim()
    : user?.email_addresses?.[0]?.email_address || "User";

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F8FA" }}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 16,
                  color: "#7A8292",
                  marginBottom: 4,
                }}
              >
                Welcome back,
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_700Bold",
                  fontSize: 28,
                  color: "#000000",
                }}
              >
                {displayName}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => router.push("/(app)/profile")}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: "#00454F",
                alignItems: "center",
                justifyContent: "center",
              }}
              activeOpacity={0.8}
            >
              <User size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={{ paddingHorizontal: 24, gap: 16 }}>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 20,
              color: "#000000",
              marginBottom: 8,
            }}
          >
            Quick Actions
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/(app)/profile")}
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E4E8EC",
              borderRadius: 12,
              padding: 20,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: "#F5F8FA",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <User size={24} color="#00454F" />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 16,
                  color: "#000000",
                  marginBottom: 4,
                }}
              >
                View Profile
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: "#7A8292",
                }}
              >
                See your account details
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E4E8EC",
              borderRadius: 12,
              padding: 20,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: "#F5F8FA",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Settings size={24} color="#00454F" />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: "Inter_600SemiBold",
                  fontSize: 16,
                  color: "#000000",
                  marginBottom: 4,
                }}
              >
                Settings
              </Text>
              <Text
                style={{
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: "#7A8292",
                }}
              >
                Manage your preferences
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
