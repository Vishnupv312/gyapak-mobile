import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { OAuthButtons } from "@/src/components/sign-up/components/OAuthButton";
import { useAppTheme } from "@/src/theme/theme";

export function SignInComponent() {
  const theme = useAppTheme();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    // TODO: wire up auth.login({ email, password })
    setTimeout(() => {
      setIsLoading(false);
      router.replace("/(root)/(tabs)");
    }, 1500);
  };

  const inputBase = {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: theme.colors.input,
    color: theme.colors.foreground,
    borderWidth: 1.5,
  };

  return (
    <View style={{ gap: 32 }}>
      {/* Header */}
      <View style={{ gap: 8 }}>
        <Text
          style={{
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 2.5,
            textTransform: "uppercase",
            color: theme.colors.primary,
          }}
        >
          Welcome back
        </Text>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            letterSpacing: -0.5,
            color: theme.colors.foreground,
          }}
        >
          Sign in to continue
        </Text>
        <Text
          style={{
            fontSize: 14,
            lineHeight: 22,
            color: theme.colors.muted,
          }}
        >
          Access your notes, streaks, AI tools, and study dashboard.
        </Text>
      </View>

      {/* Form */}
      <View style={{ gap: 16 }}>
        {/* Email */}
        <View style={{ gap: 8 }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: theme.colors.muted,
            }}
          >
            Email address
          </Text>
          <TextInput
            id="email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={theme.colors.muted + "70"}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            style={[
              inputBase,
              {
                borderColor: emailFocused
                  ? theme.colors.primary
                  : theme.colors.border,
              },
            ]}
          />
        </View>

        {/* Password */}
        <View style={{ gap: 8 }}>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: theme.colors.muted,
            }}
          >
            Password
          </Text>
          <TextInput
            id="password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor={theme.colors.muted + "70"}
            secureTextEntry
            autoCapitalize="none"
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
            style={[
              inputBase,
              {
                borderColor: passwordFocused
                  ? theme.colors.primary
                  : theme.colors.border,
              },
            ]}
          />
        </View>

        {/* Submit */}
        <TouchableOpacity
          id="sign-in-submit"
          onPress={handleSubmit}
          disabled={isLoading}
          activeOpacity={0.85}
          style={{
            borderRadius: 16,
            paddingVertical: 15,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.primary,
            opacity: isLoading ? 0.7 : 1,
            marginTop: 4,
          }}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text
              style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}
            >
              Sign in
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* OAuth */}
      <OAuthButtons mode="sign-in" />

      {/* Footer link */}
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 4 }}>
        <Text style={{ fontSize: 14, color: theme.colors.muted }}>
          New to Gyapak?
        </Text>
        <TouchableOpacity
          id="go-to-sign-up"
          onPress={() => router.push("/(auth)/sign-up")}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: theme.colors.primary,
            }}
          >
            Create your account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
