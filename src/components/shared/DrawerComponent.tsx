import { useAppTheme } from "@/src/theme/theme";
import Drawer from "expo-router/drawer";
import Header from "./Header";
const DrawerComponent = () => {
  const theme = useAppTheme();
  return (
    <Drawer
      screenOptions={{
        header: () => <Header />, // Let the Drawer render the header for all its screens

        drawerType: theme.platform.drawerType,

        drawerStyle: {
          backgroundColor: theme.colors.drawerBackground,
        },

        drawerActiveBackgroundColor: theme.colors.drawerActiveBackground,

        drawerActiveTintColor: theme.colors.drawerActiveText,

        drawerInactiveTintColor: theme.colors.drawerInactiveText,

        headerStyle: {
          backgroundColor: theme.colors.header,
        },

        headerTintColor: theme.colors.headerText,

        sceneStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)" // Matches the (tabs) folder inside (root)
        options={{
          drawerLabel: "Home Tabs",
        }}
      />
      <Drawer.Screen
        name="states"
        options={{
          drawerLabel: "State",
        }}
      />
      <Drawer.Screen
        name="notifications"
        options={{
          drawerLabel: "Notifications",
        }}
      />
      <Drawer.Screen
        name="categories"
        options={{
          drawerLabel: "Categories",
        }}
      />
      {/* <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: "Home Tabs",
        }}
      /> */}
    </Drawer>
  );
};

export default DrawerComponent;
