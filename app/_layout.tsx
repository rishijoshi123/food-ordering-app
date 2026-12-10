import {SplashScreen, Stack} from "expo-router";
import { useFonts } from 'expo-font';
import { useEffect} from "react";
import { Platform, View } from "react-native";

import './globals.css';
import useAuthStore from "@/store/auth.store";

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const { isLoading, fetchAuthenticatedUser } = useAuthStore();

  const [fontsLoaded, error] = useFonts({
    "Quicksand-Bold": require('../assets/fonts/Quicksand-Bold.ttf'),
    "Quicksand-Medium": require('../assets/fonts/Quicksand-Medium.ttf'),
    "Quicksand-Regular": require('../assets/fonts/Quicksand-Regular.ttf'),
    "Quicksand-SemiBold": require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "Quicksand-Light": require('../assets/fonts/Quicksand-Light.ttf'),
  });

  useEffect(() => {
    // A missing font should not take the whole app down: fall back to system fonts.
    if(error) console.warn('Font loading failed', error);
    if(fontsLoaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded, error]);

  useEffect(() => {
    fetchAuthenticatedUser()
  }, []);

  if((!fontsLoaded && !error) || isLoading) return null;

  // On wide web screens, show the app in a phone-sized column.
  if (Platform.OS === 'web') {
    return (
      <View style={{ flex: 1, backgroundColor: '#F4F4F5' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: 'white', overflow: 'hidden' }}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
