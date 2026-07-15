import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="ds-screen items-center justify-center px-6">
      <Text className="type-h3 text-lingua-purple">DigiProp</Text>
      <Link href="/onboarding" asChild>
        <Pressable className="mt-5 rounded-full bg-lingua-purple px-6 py-3 active:opacity-90">
          <Text className="font-poppins-semibold text-base text-white">
            View onboarding
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
