import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const CategorySlug = () => {
  const { slug } = useLocalSearchParams();
  return (
    <>
      <View>
        <Text className="text-white font-fraunces-bold ">{slug}</Text>
      </View>
    </>
  );
};

export default CategorySlug;
