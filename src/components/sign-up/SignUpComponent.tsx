import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { OAuthButtons } from "./components/OAuthButton";

/* ── Types ── */
interface PasswordRule {
  id: string;
  label: string;
  test: (pw: string) => boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

/* ── Constants ── */
const PASSWORD_RULES: PasswordRule[] = [
  { id: "length", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { id: "upper", label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { id: "number", label: "One number", test: (p) => /\d/.test(p) },
  {
    id: "special",
    label: "One special character",
    test: (p) => /[^A-Za-z0-9]/.test(p),
  },
];

const STRENGTH_META = [
  { label: "Too weak", color: "#ef4444" },
  { label: "Weak", color: "#f97316" },
  { label: "Fair", color: "#eab308" },
  { label: "Strong", color: "#22c55e" },
  { label: "Very strong", color: "#16a34a" },
] as const;

function getStrengthScore(pw: string): number {
  return PASSWORD_RULES.filter((r) => r.test(pw)).length;
}

/* ── Strength Bar ── */
function StrengthBar({ score, theme }: { score: number; theme: ReturnType<typeof useAppTheme> }) {
  const meta = STRENGTH_META[score] ?? STRENGTH_META[0];
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: "row", gap: 6 }}>
        {[1, 2, 3, 4].map((i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 4,
              backgroundColor: score >= i ? meta.color : theme.colors.border,
            }}
          />
        ))}
      </View>
      {score > 0 && (
        <Text style={{ fontSize: 11, fontWeight: "600", color: meta.color }}>
          {meta.label}
        </Text>
      )}
    </View>
  );
}

/* ── Rule Item ── */
function RuleItem({
  rule,
  passed,
  theme,
}: {
  rule: PasswordRule;
  passed: boolean;
  theme: ReturnType<typeof useAppTheme>;
}) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
      <MaterialCommunityIcons
        name={passed ? "check-circle" : "circle-outline"}
        size={14}
        color={passed ? "#22c55e" : theme.colors.muted}
      />
      <Text
        style={{
          fontSize: 12,
          color: passed ? "#22c55e" : theme.colors.muted,
        }}
      >
        {rule.label}
      </Text>
    </View>
  );
}

/* ── Main Component ── */
export function SignUpComponent() {
  const theme = useAppTheme();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [terms, setTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmFocused, setConfirmFocused] = useState(false);

  const score = getStrengthScore(password);
  const pwsMatch = password.length > 0 && confirm.length > 0 && password === confirm;
  const pwsMismatch = confirm.length > 0 && password !== confirm;

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!name.trim()) e.name = "Full name is required.";
    if (!email.includes("@")) e.email = "Enter a valid email address.";
    if (score < 2) e.password = "Password is too weak.";
    if (!pwsMatch) e.confirm = "Passwords do not match.";
    if (!terms) e.terms = "You must agree to the Terms of Service to continue.";
    return e;
  }

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setIsLoading(true);
      // TODO: wire up auth.register({ name, email, password })
      setTimeout(() => {
        setIsLoading(false);
        setSubmitted(true);
      }, 1500);
    }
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

  /* ── Success Screen ── */
  if (submitted) {
    const firstName = name.split(" ")[0];
    return (
      <View style={{ alignItems: "center", gap: 24 }}>
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            backgroundColor: theme.colors.primary,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MaterialCommunityIcons name="check-circle" size={36} color="#fff" />
        </View>
        <View style={{ alignItems: "center", gap: 8 }}>
          <Text
            style={{
              fontSize: 26,
              fontWeight: "700",
              letterSpacing: -0.5,
              color: theme.colors.foreground,
              textAlign: "center",
            }}
          >
            You&apos;re in, {firstName}!
          </Text>
          <Text
            style={{
              fontSize: 14,
              lineHeight: 22,
              color: theme.colors.muted,
              textAlign: "center",
            }}
          >
            Your Gyapak account is ready. Your journey to smarter learning
            starts now.
          </Text>
        </View>
        <TouchableOpacity
          id="go-to-dashboard"
          onPress={() => router.replace("/(root)/(tabs)")}
          activeOpacity={0.85}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            paddingVertical: 15,
            paddingHorizontal: 32,
            borderRadius: 16,
            backgroundColor: theme.colors.primary,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 15 }}>
            Go to Dashboard
          </Text>
          <MaterialCommunityIcons name="arrow-right" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    );
  }

  /* ── Form ── */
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
          Create account
        </Text>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            letterSpacing: -0.5,
            color: theme.colors.foreground,
          }}
        >
          Join Gyapak today
        </Text>
        <Text style={{ fontSize: 14, lineHeight: 22, color: theme.colors.muted }}>
          Set up your profile in seconds and start your first study session.
        </Text>
      </View>

      {/* Form fields */}
      <View style={{ gap: 16 }}>
        {/* Full name */}
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: "600", color: theme.colors.muted }}>
            Full name
          </Text>
          <TextInput
            id="name"
            value={name}
            onChangeText={(v) => {
              setName(v);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder="Arjun Sharma"
            placeholderTextColor={theme.colors.muted + "70"}
            autoCapitalize="words"
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            style={[
              inputBase,
              {
                borderColor: errors.name
                  ? "#ef4444"
                  : nameFocused
                  ? theme.colors.primary
                  : theme.colors.border,
              },
            ]}
          />
          {errors.name && (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <MaterialCommunityIcons name="close-circle" size={13} color="#ef4444" />
              <Text style={{ fontSize: 12, color: "#ef4444" }}>{errors.name}</Text>
            </View>
          )}
        </View>

        {/* Email */}
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: "600", color: theme.colors.muted }}>
            Email address
          </Text>
          <TextInput
            id="email"
            value={email}
            onChangeText={(v) => {
              setEmail(v);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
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
                borderColor: errors.email
                  ? "#ef4444"
                  : emailFocused
                  ? theme.colors.primary
                  : theme.colors.border,
              },
            ]}
          />
          {errors.email && (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <MaterialCommunityIcons name="close-circle" size={13} color="#ef4444" />
              <Text style={{ fontSize: 12, color: "#ef4444" }}>{errors.email}</Text>
            </View>
          )}
        </View>

        {/* Password + strength */}
        <View style={{ gap: 10 }}>
          <View style={{ gap: 8 }}>
            <Text style={{ fontSize: 13, fontWeight: "600", color: theme.colors.muted }}>
              Password
            </Text>
            <View>
              <TextInput
                id="password"
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  if (errors.password)
                    setErrors((p) => ({ ...p, password: undefined }));
                }}
                placeholder="Create a strong password"
                placeholderTextColor={theme.colors.muted + "70"}
                secureTextEntry={!showPw}
                autoCapitalize="none"
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                style={[
                  inputBase,
                  {
                    paddingRight: 48,
                    borderColor: errors.password
                      ? "#ef4444"
                      : passwordFocused
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
              />
              <TouchableOpacity
                id="toggle-password"
                onPress={() => setShowPw((v) => !v)}
                style={{
                  position: "absolute",
                  right: 14,
                  top: 0,
                  bottom: 0,
                  justifyContent: "center",
                }}
              >
                <MaterialCommunityIcons
                  name={showPw ? "eye-off" : "eye"}
                  size={20}
                  color={theme.colors.muted}
                />
              </TouchableOpacity>
            </View>
            {errors.password && (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                <MaterialCommunityIcons name="close-circle" size={13} color="#ef4444" />
                <Text style={{ fontSize: 12, color: "#ef4444" }}>
                  {errors.password}
                </Text>
              </View>
            )}
          </View>

          {/* Strength meter — only while typing */}
          {password.length > 0 && (
            <View style={{ gap: 10 }}>
              <StrengthBar score={score} theme={theme} />
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                {PASSWORD_RULES.map((r) => (
                  <View key={r.id} style={{ width: "48%" }}>
                    <RuleItem rule={r} passed={r.test(password)} theme={theme} />
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Confirm password */}
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 13, fontWeight: "600", color: theme.colors.muted }}>
            Confirm password
          </Text>
          <View>
            <TextInput
              id="confirm-password"
              value={confirm}
              onChangeText={(v) => {
                setConfirm(v);
                if (errors.confirm)
                  setErrors((p) => ({ ...p, confirm: undefined }));
              }}
              placeholder="Re-enter your password"
              placeholderTextColor={theme.colors.muted + "70"}
              secureTextEntry={!showConfirm}
              autoCapitalize="none"
              onFocus={() => setConfirmFocused(true)}
              onBlur={() => setConfirmFocused(false)}
              style={[
                inputBase,
                {
                  paddingRight: 48,
                  borderColor: pwsMismatch
                    ? "#ef4444"
                    : pwsMatch
                    ? "#22c55e"
                    : confirmFocused
                    ? theme.colors.primary
                    : theme.colors.border,
                },
              ]}
            />
            <TouchableOpacity
              id="toggle-confirm-password"
              onPress={() => setShowConfirm((v) => !v)}
              style={{
                position: "absolute",
                right: 14,
                top: 0,
                bottom: 0,
                justifyContent: "center",
              }}
            >
              <MaterialCommunityIcons
                name={showConfirm ? "eye-off" : "eye"}
                size={20}
                color={theme.colors.muted}
              />
            </TouchableOpacity>
          </View>
          {pwsMismatch && (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <MaterialCommunityIcons name="close-circle" size={13} color="#ef4444" />
              <Text style={{ fontSize: 12, color: "#ef4444" }}>
                Passwords do not match
              </Text>
            </View>
          )}
          {pwsMatch && (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <MaterialCommunityIcons name="check-circle" size={13} color="#22c55e" />
              <Text style={{ fontSize: 12, color: "#22c55e" }}>
                Passwords match
              </Text>
            </View>
          )}
        </View>

        {/* Separator */}
        <View style={{ height: 1, backgroundColor: theme.colors.border }} />

        {/* Terms */}
        <TouchableOpacity
          id="terms-checkbox"
          onPress={() => {
            setTerms((v) => !v);
            if (errors.terms) setErrors((p) => ({ ...p, terms: undefined }));
          }}
          activeOpacity={0.7}
          style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}
        >
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 6,
              borderWidth: 1.5,
              marginTop: 2,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: terms ? theme.colors.primary : "transparent",
              borderColor: errors.terms
                ? "#ef4444"
                : terms
                ? theme.colors.primary
                : theme.colors.border,
            }}
          >
            {terms && (
              <MaterialCommunityIcons name="check" size={13} color="#fff" />
            )}
          </View>
          <Text
            style={{
              flex: 1,
              fontSize: 13,
              lineHeight: 20,
              color: theme.colors.muted,
            }}
          >
            I agree to Gyapak&apos;s{" "}
            <Text style={{ color: theme.colors.primary, fontWeight: "700" }}>
              Terms of Service
            </Text>{" "}
            and{" "}
            <Text style={{ color: theme.colors.primary, fontWeight: "700" }}>
              Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>
        {errors.terms && (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <MaterialCommunityIcons name="close-circle" size={13} color="#ef4444" />
            <Text style={{ fontSize: 12, color: "#ef4444" }}>{errors.terms}</Text>
          </View>
        )}

        {/* Submit */}
        <TouchableOpacity
          id="sign-up-submit"
          onPress={handleSubmit}
          disabled={isLoading}
          activeOpacity={terms ? 0.85 : 1}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            paddingVertical: 15,
            borderRadius: 16,
            backgroundColor: terms ? theme.colors.primary : theme.colors.border,
            opacity: isLoading ? 0.7 : 1,
          }}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text
                style={{
                  fontWeight: "700",
                  fontSize: 15,
                  color: terms ? "#fff" : theme.colors.muted,
                }}
              >
                Create my account
              </Text>
              <MaterialCommunityIcons
                name="arrow-right"
                size={18}
                color={terms ? "#fff" : theme.colors.muted}
              />
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* OAuth */}
      <OAuthButtons mode="sign-up" />

      {/* Footer link */}
      <View style={{ flexDirection: "row", justifyContent: "center", gap: 4 }}>
        <Text style={{ fontSize: 14, color: theme.colors.muted }}>
          Already have an account?
        </Text>
        <TouchableOpacity
          id="go-to-sign-in"
          onPress={() => router.push("/(auth)/sign-in")}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: theme.colors.primary,
            }}
          >
            Sign in
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
