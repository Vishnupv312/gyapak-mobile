import { useAppTheme } from "@/src/theme/theme";
import { Text, TouchableOpacity, View } from "react-native";

/* ── Google "G" icon — no react-native-svg dependency ── */
function GoogleIcon() {
  return (
    <View
      style={{
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#e0e0e0",
      }}
    >
      <Text
        style={{
          fontSize: 12,
          fontWeight: "800",
          color: "#4285F4",
          lineHeight: 14,
        }}
      >
        G
      </Text>
    </View>
  );
}

interface OAuthButtonsProps {
  mode?: "sign-up" | "sign-in";
  onGoogleAuth?: () => Promise<void>;
}

export function OAuthButtons({
  mode = "sign-up",
  onGoogleAuth,
}: OAuthButtonsProps) {
  const theme = useAppTheme();
  const label = `${mode === "sign-up" ? "Sign up" : "Sign in"} with Google`;

  const handleGoogle = async () => {
    if (onGoogleAuth) {
      await onGoogleAuth();
    } else {
      console.warn("No Google OAuth handler provided.");
    }
  };

  return (
    <View style={{ gap: 16 }}>
      {/* Divider */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View
          style={{ flex: 1, height: 1, backgroundColor: theme.colors.border }}
        />
        <Text style={{ fontSize: 12, color: theme.colors.muted }}>
          or continue with
        </Text>
        <View
          style={{ flex: 1, height: 1, backgroundColor: theme.colors.border }}
        />
      </View>

      {/* Google button */}
      <TouchableOpacity
        id="oauth-google"
        onPress={handleGoogle}
        activeOpacity={0.8}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          paddingVertical: 14,
          borderRadius: 16,
          backgroundColor: theme.colors.card,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
        }}
      >
        <GoogleIcon />
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: theme.colors.foreground,
          }}
        >
          {label}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
