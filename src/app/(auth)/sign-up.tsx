import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as z from "zod";

const signUpSchema = z.object({
  fullName: z
    .string({ error: "Name must be a string" })
    .min(5, "Name must be at least 5 characters")
    .max(50, "Name is too long"),

  email: z
    .string({ error: "Email must be a string" })
    .email("Enter a valid email address"),
  password: z.string({ error: "Password is Required" }),
});

type SignUpForm = z.infer<typeof signUpSchema>;

const SignUp = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  const onSignUp = (data: SignUpForm) => {
    console.log("Form Data", data);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <ScrollView
        // Use contentContainerStyle for layout logic
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 16,
          paddingVertical: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Image
            source={require("../../../assets/images/gyapak-logo-removebg-preview.png")}
            className="w-32 h-16 mb-4"
            resizeMode="contain"
          />
          <Text className="text-2xl font-bold text-black mb-6">
            Create Account
          </Text>

          {/* Name Row */}
          <View className="flex-row gap-4 mb-4">
            <Controller
              control={control}
              name="fullName"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  placeholder="Full Name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  className={`flex-1 border-2 ${errors.fullName ? "border-red-400" : `border-gray-200`} rounded-xl px-4 py-3 font-medium focus:border-blue-500`}
                />
              )}
            />
            {errors.fullName && (
              <View>
                <Text className="font-semibold text-red-600 mt-1 ">
                  {errors.fullName.message}
                </Text>
              </View>
            )}
          </View>

          {/* Email Field - Should be full width */}
          <View className="flex gap-4">
            <Controller
              name="email"
              control={control}
              render={({ field: { onBlur, onChange, value } }) => (
                <TextInput
                  placeholder="Email Address"
                  keyboardType="email-address"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  autoCapitalize="none"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 font-medium focus:border-blue-500"
                />
              )}
            />
            {errors.email && (
              <View>
                <Text className="mt-1 text-red-500 text-semibold">
                  {errors.email.message}
                </Text>
              </View>
            )}

            <Controller
              name="password"
              control={control}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="Password"
                  secureTextEntry={true}
                  autoCapitalize="none"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 font-medium focus:border-blue-500"
                />
              )}
            />
            {errors.password && (
              <View>
                <Text className="mt-1 text-red-500 text-semibold">
                  {errors.password.message}
                </Text>
              </View>
            )}
          </View>
          <TouchableOpacity
            className="flex bg-blue-500   px-4 py-3 mt-5 rounded-lg items-center "
            onPress={handleSubmit(onSignUp)}
          >
            <Text className="text-white font-bold"> Create Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignUp;
