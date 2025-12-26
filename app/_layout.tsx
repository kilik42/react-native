import { Stack } from "expo-router";
//import global styles from "../styles/global.css";
import "./globals.css";

export default function RootLayout() {
  return (
  <Stack>
    <Stack.Screen 
      name="(tabs)" 
      options={{headerShown: false}} 
    />

    <Stack.Screen
    name ="movies/[id]"
    options ={{
      headerTitle: "Movie Details",
      headerTitleAlign: "center",
    }}
    />
  </Stack>
  )
}
