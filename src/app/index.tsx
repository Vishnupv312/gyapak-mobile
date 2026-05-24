// app/index.tsx
import { Redirect } from "expo-router";

// const useAuthentication = () => {
//   // For demonstration purposes:
//   const isLoading = false; // Set to true to see the loading spinner
//   const isSignedIn = false; // Toggle this to test routing
//   return { isLoading, isSignedIn };
// };

export default function Index() {
  // const { isLoading, isSignedIn } = useAuthentication();

  // While checking for an authentication token, show a loading indicator.
  // if (isLoading) {
  //   return (
  //     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
  //       <ActivityIndicator size="large" />
  //     </View>
  //   );
  // }

  // If the user is signed in, redirect them to the main part of the app.
  // if (isSignedIn) {
  return <Redirect href="/(root)/(tabs)" />;
  // }

  // If not signed in, redirect to your authentication flow.
  // You will need to create a file at `app/(auth)/sign-up.tsx` for this to work.
  // return <Redirect href="/(auth)/sign-up" />;
}
