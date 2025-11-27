import { GlobalProvider } from '@/lib /global-provider';
import { useFonts } from 'expo-font';
import { Stack } from "expo-router";
import { useEffect } from 'react';
import { Text, View } from 'react-native';
import './global.css';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Rubik-Bold": require("../assets/fonts/Rubik-Bold.ttf"),
    "Rubik-Medium": require("../assets/fonts/Rubik-Medium.ttf"),
    "Rubik": require("../assets/fonts/Rubik-Regular.ttf"),
    "Rubik-SemiBold": require("../assets/fonts/Rubik-SemiBold.ttf"),
    "Rubik-Light": require("../assets/fonts/Rubik-Light.ttf"),
    "Rubik-ExtraBold": require("../assets/fonts/Rubik-ExtraBold.ttf")
  });

  useEffect(() => {
    if (fontsLoaded) {
      console.log("Fonts loaded successfully");
      // SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Loading..123123123123.</Text>
    </View>; // or a loading spinner
  }
  return <GlobalProvider>
    <Stack screenOptions={{ headerShown: false }} />
  </GlobalProvider>;
}
