
import "../../global.css"
import { Stack } from "expo-router";
import { SafeAreaListener, SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useMMKVBoolean } from 'react-native-mmkv' 

export default function RootLayout() {
  const [darkmode, setDarkmode] = useMMKVBoolean('darkmode')
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1}}>
        <Stack screenOptions={{headerStyle: {backgroundColor: darkmode ? "black" : "white"}, headerTitleStyle: {color: darkmode ? "white" : "black"}}}>
         <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
        <Stack.Screen name="details" options={{ title: 'Details'}} />
        <Stack.Screen name="register" options={{ title: 'Register', headerTitleStyle: {color: darkmode ? "white" : "black"}, headerStyle: {backgroundColor: darkmode ? "black" : "white"}}} />
        </Stack>
        </SafeAreaView>
    </SafeAreaProvider>
  );
}
