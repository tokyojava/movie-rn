import icons from "@/constants/icons";
import images from "@/constants/images";
import { login } from "@/lib /appwrite";
import { useCallback } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignInPage() {
  const handleLogin = useCallback(async () => {
    const result = await login();
    if (result) {
      console.log("Login successful:", result);
    } else {
      console.log("Login failed");
    }
  }, []);
  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView contentContainerClassName="h-full">
        <Image source={images.onboarding} className="w-full h-4/6"
          resizeMode="contain" />
        <View className="px-10">
          <Text className="text-base text-center uppercase font-rubik text-black-200">
            Welcome to ReState
          </Text>
          <Text className="text-3xl text-center font-rubik-bold text-black-300 mt-2">
            Let's Get You Close To {"\n"}
            <Text className="text-primary-300">Your Ideal Home</Text>
          </Text>
          <Text className="text-lg text-center font-rubik text-black-200 mt-12">
            Login to ReState with Google
          </Text>
          <TouchableOpacity onPress={handleLogin}
            className="bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5 flex-row justify-center items-center"
          >
            <Image source={icons.google} className="w-5 h-5" resizeMode="contain" />
            <Text className="ml-2">Continue with Google</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

});