import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
    Icon,
    Label,
    NativeTabs,
    VectorIcon,
} from "expo-router/unstable-native-tabs";
import { Platform } from "react-native";
const TabsComponent = () => {
  return (
    <>
      <NativeTabs>
        <NativeTabs.Trigger name="index">
          {Platform.OS === "ios" ? (
            <Icon sf="house.fill" />
          ) : (
            <Icon src={<VectorIcon family={MaterialIcons} name="home" />} />
          )}
          <Label>Home</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="search">
          {Platform.OS === "ios" ? (
            <Icon sf="magnifyingglass" />
          ) : (
            <Icon src={<VectorIcon family={MaterialIcons} name="search" />} />
          )}
          <Label>Search</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="saved">
          {Platform.OS === "ios" ? (
            <Icon sf="heart.fill" />
          ) : (
            <Icon src={<VectorIcon family={MaterialIcons} name="favorite" />} />
          )}
          <Label>Saved</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="profile">
          {Platform.OS === "ios" ? (
            <Icon sf="person.fill.badge.plus" />
          ) : (
            <Icon
              src={<VectorIcon family={MaterialIcons} name="person-add" />}
            />
          )}
          <Label>Profile</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </>
  );
};

export default TabsComponent;
