import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import VerificationModal from "@/components/VerificationModal";
import { images } from "@/constants/images";

export default function SignUp() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView
        edges={["top", "bottom"]}
        style={{ flex: 1, backgroundColor: "#fff" }}
      >
        <ScrollView
          className="flex-1 bg-white"
          contentContainerClassName="min-h-full px-6 pb-8 pt-4"
          contentInsetAdjustmentBehavior="never"
          showsVerticalScrollIndicator={false}
        >
          <Pressable onPress={() => router.back()} className="mb-3">
            <Text style={{ fontSize: 28, color: "#0f1724", fontWeight: "700" }}>
              ‹
            </Text>
          </Pressable>

          <Text className="font-poppins-bold text-[34px] leading-[44px] text-text-primary">
            Create your account
          </Text>
          <Text className="mt-2 font-poppins text-[16px] leading-[24px] text-[#68728f]">
            Start your journey to find your dream property ✨
          </Text>

          <View className="mt-4 overflow-hidden rounded-[14px]">
            <Image
              source={images.onboardingArtwork}
              className="w-full h-[260px] rounded-[14px]"
              resizeMode="cover"
            />
          </View>

          <View className="mt-6 rounded-[12px] border border-[#eef0f7] bg-white p-4">
            <Text className="text-[13px] text-[#68728f]">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="alex@gmail.com"
              keyboardType="email-address"
              className="mt-2 text-[16px] text-text-primary"
            />
          </View>

          <View className="mt-4 rounded-[12px] border border-[#eef0f7] bg-white p-4">
            <Text className="text-[13px] text-[#68728f]">Password</Text>
            <View className="flex-row items-center justify-between">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="●●●●●●●●"
                secureTextEntry
                className="mt-2 flex-1 text-[16px] text-text-primary"
              />
              <Pressable className="ml-2">
                <Text className="text-[#68728f]">👁</Text>
              </Pressable>
            </View>
          </View>

          <Pressable
            accessibilityLabel="Sign Up"
            className="mt-4 h-[64px] items-center justify-center rounded-[14px] border border-[#5b38f7] bg-[#6a4dff]"
            style={{
              shadowColor: "#6a4dff",
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.25,
              shadowRadius: 16,
              elevation: 4,
            }}
            onPress={() => setModalVisible(true)}
          >
            <Text className="font-poppins-semibold text-[18px] text-white">
              Sign Up
            </Text>
          </Pressable>

          <View className="mt-6 flex-row items-center justify-center">
            <View className="h-px flex-1 bg-[#eef0f7]" />
            <Text className="mx-3 text-[#68728f]">or continue with</Text>
            <View className="h-px flex-1 bg-[#eef0f7]" />
          </View>

          <Pressable
            className="mt-4 flex-row items-center rounded-[12px] border border-[#eef0f7] p-4"
            onPress={() => {}}
          >
            <View className="mr-4 h-9 w-9 items-center justify-center rounded-full border border-[#e5e7eb] bg-white">
              <Text
                style={{ color: "#4285F4", fontSize: 18, fontWeight: "700" }}
              >
                G
              </Text>
            </View>
            <Text className="text-[16px] text-[#0f1724]">
              Continue with Google
            </Text>
          </Pressable>

          <Pressable
            className="mt-3 flex-row items-center rounded-[12px] border border-[#eef0f7] p-4"
            onPress={() => {}}
          >
            <View className="mr-4 h-9 w-9 items-center justify-center rounded-full border border-[#e5e7eb] bg-white">
              <Text
                style={{ color: "#1877F2", fontSize: 20, fontWeight: "700" }}
              >
                f
              </Text>
            </View>
            <Text className="text-[16px] text-[#0f1724]">
              Continue with Facebook
            </Text>
          </Pressable>

          <Pressable
            className="mt-3 flex-row items-center rounded-[12px] border border-[#eef0f7] p-4"
            onPress={() => {}}
          >
            <View className="mr-4 h-9 w-9 items-center justify-center rounded-full border border-[#e5e7eb] bg-white">
              <Text
                style={{ color: "#111827", fontSize: 19, fontWeight: "700" }}
              >
                
              </Text>
            </View>
            <Text className="text-[16px] text-[#0f1724]">
              Continue with Apple
            </Text>
          </Pressable>

          <View className="mt-6 flex-row items-center justify-center rounded-full border border-[#eef0f7] bg-[#f8faff] px-4 py-3">
            <Text className="mr-2 text-[14px] text-[#68728f]">
              Already have an account?
            </Text>
            <Pressable
              onPress={() => router.push("/sign-in")}
              accessibilityLabel="Log In"
            >
              <Text className="font-poppins-semibold text-[14px] text-[#6a4dff]">
                Log in
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>

      <VerificationModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
}
