// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  const isSignedIn = true;
  const isLoaded = true;
  if (!isLoaded) return null;
  if (isSignedIn) return <Redirect href="/(root)/(tabs)" />;
  return <Redirect href="/(auth)/sign-up" />;
}
