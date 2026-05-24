import { Images } from "@/src/constants/image";
import { SignUpComponent } from "@/src/components/sign-up/SignUpComponent";
import { useAppTheme } from "@/src/theme/theme";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const features = [
  {
    icon: "🧠",
    headline: "AI Counsellor",
    body: "Get instant explanations, strategies, and guidance whenever you're stuck.",
  },
  {
    icon: "📖",
    headline: "Smart Notes Canvas",
    body: "Organise notes, mind maps, and concepts in one focused workspace.",
  },
  {
    icon: "🔥",
    headline: "Focus Streaks",
    body: "Build daily momentum and stay accountable with streak tracking.",
  },
];

const SignUp = () => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: theme.colors.background }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Brand */}
        <View style={{ marginBottom: 32 }}>
          <Image
            source={Images.logo}
            style={{ width: 120, height: 40 }}
            resizeMode="contain"
          />
        </View>

        {/* Editorial headline */}
        <View style={{ marginBottom: 32, gap: 8 }}>
          <Text
            style={{
              fontSize: 30,
              fontWeight: "700",
              letterSpacing: -0.5,
              lineHeight: 36,
              color: theme.colors.foreground,
            }}
          >
            Begin your{"\n"}
            <Text
              style={{
                fontStyle: "italic",
                color: theme.colors.primary,
              }}
            >
              learning journey.
            </Text>
          </Text>
          <Text
            style={{
              fontSize: 13,
              fontStyle: "italic",
              color: theme.colors.muted,
              lineHeight: 20,
            }}
          >
            "The expert in anything was once a beginner."
          </Text>
          <Text
            style={{
              fontSize: 14,
              lineHeight: 22,
              color: theme.colors.muted,
              marginTop: 4,
            }}
          >
            Create your account and unlock AI-powered tools for notes, revision,
            and competitive exam preparation.
          </Text>
        </View>

        {/* Feature cards */}
        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginBottom: 36,
          }}
        >
          {features.map(({ icon, headline, body }) => (
            <View
              key={headline}
              style={{
                flex: 1,
                borderRadius: 16,
                padding: 14,
                backgroundColor: theme.colors.card,
                borderWidth: 1,
                borderColor: theme.colors.border,
                gap: 6,
              }}
            >
              <Text style={{ fontSize: 20 }}>{icon}</Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "700",
                  color: theme.colors.foreground,
                }}
              >
                {headline}
              </Text>
              <Text
                style={{
                  fontSize: 11,
                  lineHeight: 16,
                  color: theme.colors.muted,
                }}
              >
                {body}
              </Text>
            </View>
          ))}
        </View>

        {/* Separator */}
        <View
          style={{
            height: 1,
            backgroundColor: theme.colors.border,
            marginBottom: 36,
          }}
        />

        {/* Form */}
        <SignUpComponent />

        {/* Trust footer */}
        <Text
          style={{
            fontSize: 12,
            color: theme.colors.muted,
            textAlign: "center",
            marginTop: 32,
            lineHeight: 18,
          }}
        >
          Trusted by aspirants preparing for UPSC, JEE, NEET, SSC, CAT, and
          more.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUp;
