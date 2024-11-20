import { Stack } from "expo-router";

export default function UserStack() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: "User Profile" }} />
      <Stack.Screen name="register" options={{ title: "Register" }} />
      <Stack.Screen name="likedProducts" options={{ title: "user liked products" }} />
      <Stack.Screen name="sales" />
      <Stack.Screen name="purchases" />
      <Stack.Screen name="myProducts" />

    </Stack>
  );
}