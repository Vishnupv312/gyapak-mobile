import Feather from "@expo/vector-icons/Feather";
import FontAwesomeFive from "@expo/vector-icons/FontAwesome5";
import { DrawerActions } from "@react-navigation/native";
import { Image } from "expo-image";
import { useNavigation } from "expo-router";
import { TouchableOpacity, View, useColorScheme } from "react-native";
const Header = () => {
  const colorSchema = useColorScheme();
  const navigation = useNavigation();
  return (
    <View className="flex flex-row justify-between items-center  w-full border-b border-black  px-3 py-4  ">
      <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
        <Feather
          name="menu"
          size={24}
          color={colorSchema === "light" ? "black" : "white"}
        />
      </TouchableOpacity>
      <Image
        source={require("../../../assets/images/gyapak-logo-removebg-preview.png")}
        className="w-6 h-12 "
        contentFit="contain"
      />
      <TouchableOpacity>
        <FontAwesomeFive
          name="user-circle"
          size={24}
          color={colorSchema === "light" ? "black" : "white"}
        />
      </TouchableOpacity>
    </View>
  );
};
export default Header;
