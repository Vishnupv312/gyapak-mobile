import { useAppTheme } from "@/src/theme/theme";
import { Drawer } from "expo-router/drawer";

import CustomDrawerContent from "./CustomDrawerContent";
import Header from "./Header";

const DrawerComponent = () => {
  const theme = useAppTheme();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        header: () => <Header />,

        drawerType: theme.platform.drawerType,

        drawerStyle: {
          backgroundColor: theme.colors.drawerBackground,
        },
        sceneStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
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

      {/* <Drawer.Screen
        name="(tabs)/notification"
        options={{
          drawerLabel: "Notification",
        }}
      /> */}

      {/* <Drawer.Screen
        name="/(tabs)/categories"
        options={{
          drawerLabel: "Categories",
        }}
      /> */}
    </Drawer>
  );
};

export default DrawerComponent;
