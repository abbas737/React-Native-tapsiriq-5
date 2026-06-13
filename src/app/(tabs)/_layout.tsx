import {Tabs} from "expo-router"
import Ionicons from '@expo/vector-icons/Ionicons'


const Layout = () => {
  return (
   <Tabs screenOptions={{tabBarActiveTintColor: 'black'}}>
    <Tabs.Screen name='index' options={{ title: 'Home', headerShown: false, tabBarIcon: ({size, color, focused}) => <Ionicons color={color} size={size} name={ focused ? "home" : "home-outline"}/>}}/>
    <Tabs.Screen name='profile' options={{ title: 'Profile', tabBarIcon: ({size, color, focused}) => <Ionicons color={color} size={size} name={ focused ? "person" : "person-outline"}/>}}/>
   </Tabs>
  )
}

export default Layout

