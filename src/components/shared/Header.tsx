import { useAppTheme } from "@/src/theme/theme";
import Feather from "@expo/vector-icons/Feather";
import FontAwesomeFive from "@expo/vector-icons/FontAwesome5";
import { DrawerActions } from "@react-navigation/native";
import { useNavigation } from "expo-router";
import { useColorScheme } from "nativewind";
import { Text, TouchableOpacity, View } from "react-native";

const Header = () => {
  const { colorScheme } = useColorScheme();
  const navigation = useNavigation();
  const { colors } = useAppTheme();
  return (
    <View
      style={{ borderColor: colors.border }}
      className="flex flex-row justify-between items-center w-full border-b  dark:border-zinc-800 px-3 py-4"
    >
      <TouchableOpacity
        onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      >
        <Feather
          name="menu"
          size={24}
          color={colorScheme === "light" ? "black" : "white"}
        />
      </TouchableOpacity>
      <Text
        className="font-inter-bold text-primary lowercase "
        style={{ color: colors.primary }}
      >
        Gyapak.in
      </Text>
      {/* <Image
        source={require("../../../assets/images/gyapak-logo-removebg-preview.png")}
        className="w-6 h-12 "
        resizeMode="contain"
      /> */}
      <TouchableOpacity>
        <FontAwesomeFive
          name="user-circle"
          size={24}
          color={colorScheme === "light" ? "black" : "white"}
        />
      </TouchableOpacity>
    </View>
  );
};
export default Header;
