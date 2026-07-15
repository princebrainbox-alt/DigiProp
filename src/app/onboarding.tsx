import { Stack, useRouter } from "expo-router";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";

// This is the onboarding screen that users see when they first open the app. It provides a brief introduction to the app and a button to get started.

export default function Onboarding() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const artworkScale = width / 884;
  const heroHeight = 720 * artworkScale;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView
        edges={["top", "bottom"]}
        style={{ flex: 1, backgroundColor: "#fff" }}
      >
        <ScrollView
          className="flex-1 bg-white"
          contentContainerClassName="min-h-full px-7 pb-8 pt-4"
          contentInsetAdjustmentBehavior="never"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row items-center justify-center">
            <View className="h-[92px] w-[54px] overflow-hidden">
              <Image
                source={images.houseLogo}
                className="h-[130px] w-[156px]"
                resizeMode="stretch"
              />
            </View>
            <Text className="-ml-1 font-poppins-bold text-[31px] leading-[40px] text-text-primary">
              DigiProp
            </Text>
          </View>

          <View className="mt-6">
            <Text className="font-poppins-bold text-[38px] leading-[49px] tracking-[-1px] text-text-primary">
              Your Dream
            </Text>
            <Text className="font-poppins-bold text-[38px] leading-[49px] tracking-[-1px] text-text-primary">
              <Text className="text-lingua-purple">Property</Text> Connect
            </Text>
            <Text className="mt-5 font-poppins text-[18px] leading-[29px] text-[#68728f]">
              A unique platform to connect you{"\n"}to your dream property.
            </Text>
          </View>

          <View
            className="mt-2 overflow-hidden"
            style={{ height: heroHeight, marginLeft: -28, width }}
          >
            <Image
              source={images.onboardingArtwork}
              className="absolute left-0"
              resizeMode="stretch"
              style={{
                height: 1779 * artworkScale,
                top: -700 * artworkScale,
                width,
              }}
            />
          </View>

          <Pressable
            accessibilityLabel="Get started"
            className="mt-2 h-[76px] items-center justify-center rounded-[26px] bg-lingua-deep-purple active:opacity-90"
            onPress={() => router.push("/sign-up")}
          >
            <Text className="font-poppins-semibold text-[28px] text-white">
              Get Started
            </Text>
            <Text className="absolute right-8 top-[17px] font-poppins text-[47px] leading-[45px] text-white">
              ›
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
