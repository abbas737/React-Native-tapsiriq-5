
import "../../global.css"
import { Stack } from "expo-router";
import { SafeAreaListener, SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}}>
        <Stack>
         <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
        <Stack.Screen name="details" options={{ title: 'Details'}} />
        <Stack.Screen name="register" options={{ title: 'Register'}} />
        </Stack>
        </SafeAreaView>
    </SafeAreaProvider>
  );
}
