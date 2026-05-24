import { useAppTheme } from "@/src/theme/theme";
import { ScrollView, Text, TouchableOpacity } from "react-native";

const TABS = ["Jobs", "Exam", "Results", "Admit Card"];

type Props = {
  active: string;
  onSelect: (tab: string) => void;
};

export default function TabFilter({ active, onSelect }: Props) {
  const { colors } = useAppTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-2 pb-1 mb-4"
    >
      {TABS.map((tab) => {
        const isActive = tab === active;
        return (
          <TouchableOpacity
            key={tab}
            onPress={() => onSelect(tab)}
            activeOpacity={0.75}
            style={{
              backgroundColor: isActive ? colors.primary : "transparent",
              borderColor: isActive ? colors.primary : colors.border,
              borderWidth: 1,
              borderRadius: 999,
              paddingHorizontal: 20,
              paddingVertical: 8,
            }}
          >
            <Text
              style={{ color: isActive ? "#FFFFFF" : colors.muted }}
              className="font-bold text-sm"
            >
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
