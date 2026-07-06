import { useFonts } from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import "../global.css";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    sansBold: require("../assets/fonts/PlusJakartaSans-Bold.ttf"),
    sansExtraBold: require("../assets/fonts/PlusJakartaSans-ExtraBold.ttf"),
    sansLight: require("../assets/fonts/PlusJakartaSans-Light.ttf"),
    sansMedium: require("../assets/fonts/PlusJakartaSans-Medium.ttf"),
    sansRegular: require("../assets/fonts/PlusJakartaSans-Regular.ttf"),
    sansSemiBold: require("../assets/fonts/PlusJakartaSans-SemiBold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="Onboarding" />
      <Stack.Screen name="(auth)" />
    </Stack>
  );
}
