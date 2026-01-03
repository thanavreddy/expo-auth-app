import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  ChevronLeft,
  Mail,
  User as UserIcon,
  LogOut,
} from "lucide-react-native";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { useClerkAuth } from "@/utils/clerk/store";
import { signOut } from "@/utils/clerk/api";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, clearUser } = useClerkAuth();
  const [loading, setLoading] = useState(false);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          setLoading(true);
          const result = await signOut();

          if (result.success) {
            clearUser();
            router.replace("/(auth)/welcome");
          } else {
            Alert.alert("Error", result.error || "Failed to sign out");
          }

          setLoading(false);
        },
      },
    ]);
  };

  if (!fontsLoaded) {
    return null;
  }

  const displayName = user?.first_name
    ? `${user.first_name} ${user.last_name || ""}`.trim()
    : "User";

  const email = user?.email_addresses?.[0]?.email_address || "No email";
  const userId = user?.id || "Unknown";

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F8FA" }}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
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
            Profile
          </Text>

          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 16,
              color: "#7A8292",
              lineHeight: 24,
            }}
          >
            Your account information
          </Text>
        </View>

        {/* Profile Avatar */}
        <View
          style={{
            paddingHorizontal: 24,
            marginBottom: 32,
            alignItems: "center",
          }}
        >
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: "#00454F",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontFamily: "Inter_700Bold",
                fontSize: 40,
                color: "#FFFFFF",
              }}
            >
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 24,
              color: "#000000",
              marginBottom: 4,
            }}
          >
            {displayName}
          </Text>

          <Text
            style={{
              fontFamily: "Inter_400Regular",
              fontSize: 14,
              color: "#7A8292",
            }}
          >
            {email}
          </Text>
        </View>

        {/* Account Details */}
        <View style={{ paddingHorizontal: 24, gap: 16, marginBottom: 32 }}>
          <Text
            style={{
              fontFamily: "Inter_700Bold",
              fontSize: 20,
              color: "#000000",
              marginBottom: 8,
            }}
          >
            Account Details
          </Text>

          {/* Name Card */}
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E4E8EC",
              borderRadius: 12,
              padding: 20,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#F5F8FA",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <UserIcon size={20} color="#00454F" />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 14,
                    color: "#7A8292",
                    marginBottom: 4,
                  }}
                >
                  Full Name
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 16,
                    color: "#000000",
                  }}
                >
                  {displayName}
                </Text>
              </View>
            </View>
          </View>

          {/* Email Card */}
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E4E8EC",
              borderRadius: 12,
              padding: 20,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#F5F8FA",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Mail size={20} color="#00454F" />
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 14,
                    color: "#7A8292",
                    marginBottom: 4,
                  }}
                >
                  Email Address
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 16,
                    color: "#000000",
                  }}
                >
                  {email}
                </Text>
              </View>
            </View>
          </View>

          {/* User ID Card */}
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E4E8EC",
              borderRadius: 12,
              padding: 20,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#F5F8FA",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 16,
                    color: "#00454F",
                  }}
                >
                  ID
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: "Inter_500Medium",
                    fontSize: 14,
                    color: "#7A8292",
                    marginBottom: 4,
                  }}
                >
                  User ID
                </Text>
                <Text
                  style={{
                    fontFamily: "Inter_600SemiBold",
                    fontSize: 12,
                    color: "#000000",
                  }}
                  numberOfLines={1}
                  ellipsizeMode="middle"
                >
                  {userId}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Sign Out Button */}
        <View style={{ paddingHorizontal: 24 }}>
          <TouchableOpacity
            onPress={handleSignOut}
            disabled={loading}
            style={{
              backgroundColor: loading ? "#FCC" : "#FFFFFF",
              borderWidth: 1,
              borderColor: "#F44336",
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
            {loading ? (
              <ActivityIndicator color="#F44336" />
            ) : (
              <LogOut size={20} color="#F44336" />
            )}
            <Text
              style={{
                fontFamily: "Inter_600SemiBold",
                fontSize: 16,
                color: "#F44336",
              }}
            >
              {loading ? "Signing Out..." : "Sign Out"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
