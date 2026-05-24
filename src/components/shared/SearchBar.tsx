import { useAppTheme } from "@/src/theme/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { TextInput, View } from "react-native";
type Props = {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Search Jobs, Exams, Results...",
}: Props) {
  const { colors, spacing, radius } = useAppTheme();
  return (
    <View
      style={{ backgroundColor: colors.elevatedCard }}
      className="flex-row items-center border border-border rounded-xl px-4 py-3 gap-3 mb-5"
    >
      <MaterialCommunityIcons name="magnify" size={22} color="#9CA3AF" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={{ color: colors.foreground }}
        className="flex-1 font-sans text-sm"
        returnKeyType="search"
      />
    </View>
  );
}
