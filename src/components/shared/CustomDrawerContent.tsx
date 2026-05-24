import { Images } from "@/src/constants/image";
import { fetchAllCategoryList } from "@/src/service/categories.service";
import { fetchStates } from "@/src/service/state.service";
import { useAppTheme } from "@/src/theme/theme";
import Feather from "@expo/vector-icons/Feather";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useColorScheme } from "nativewind";
import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function CustomDrawerContent(
  props: DrawerContentComponentProps,
) {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  const [statesOpen, setStatesOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const {
    data: categoryData,
    isLoading: categoryLoading,
    isError: categoryError,
  } = useQuery({
    queryKey: ["category-list"],
    queryFn: fetchAllCategoryList,
    staleTime: 60 * 60 * 1000, //1 hr
  });

  const {
    data: stateData,
    isLoading: stateLoading,
    isError: stateError,
  } = useQuery({
    queryKey: ["state-list"],
    queryFn: fetchStates,
    staleTime: 60 * 60 * 1000, //1 hr
  });

  const theme = useAppTheme();

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: theme.colors.drawerBackground }}
    >
      {/* DRAWER HEADER */}
      <View className="pt-2 px-6 pb-6 border-b border-zinc-800">
        <View className="flex-row items-center justify-between">
          <Image
            source={Images.logo}
            className="w-16 h-12"
            resizeMode="contain"
          />
          {/* <Text className="text-primary text-3xl font-bold">Gyapak.in</Text> */}

          <View className="flex-row items-center gap-4">
            <TouchableOpacity onPress={toggleColorScheme}>
              <Feather
                name={colorScheme === "dark" ? "sun" : "moon"}
                color={colorScheme === "light" ? "black" : "white"}
                size={22}
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => props.navigation.closeDrawer()}>
              <Feather
                name="x"
                color={colorScheme === "light" ? "black" : "white"}
                size={22}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* SCROLLABLE CONTENT */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          paddingTop: 20,
          paddingRight: -3,
        }}
      >
        <DrawerItem
          label={() => (
            <Text className="text-black dark:text-white font-medium text-base">
              Home
            </Text>
          )}
          onPress={() => props.navigation.navigate("(tabs)")}
        />
        <DrawerItem
          label={() => (
            <Text className="text-black dark:text-white font-medium text-base">
              About Us
            </Text>
          )}
          onPress={() => props.navigation.navigate("/about-us/index")}
        />

        <DrawerItem
          label={() => (
            <View className="flex-row items-center gap-4">
              <MaterialCommunityIcons
                name="post-outline"
                size={16}
                color={colorScheme === "light" ? "black" : "white"}
              />
              <Text className="text-black dark:text-white font-medium text-base">
                Blog
              </Text>
            </View>
          )}
          onPress={() => router.push("/(root)/(tabs)/blog")}
        />

        <DrawerItem
          label={() => (
            <View className="flex-row items-center gap-4">
              <MaterialCommunityIcons
                name="school-outline"
                size={16}
                color={colorScheme === "light" ? "black" : "white"}
              />
              <Text className="text-black dark:text-white font-medium text-base">
                Colleges
              </Text>
            </View>
          )}
          onPress={() => router.push("/(root)/(tabs)/college")}
        />

        {/* <View className="h-[1px] bg-zinc-800 mx-4 my-2" /> */}

        <DrawerItem
          style={{
            marginHorizontal: 0,
          }}
          labelStyle={{
            marginLeft: 0,
          }}
          // contentContainerStyle={{
          //   paddingRight: 0,
          //   paddingLeft: 0,
          // }}
          label={() => (
            <View className="flex-row justify-between items-center flex-1 ">
              <View className="flex flex-row gap-4 justify-center items-center ">
                <Feather
                  size={15}
                  color={colorScheme === "light" ? "black" : "white"}
                  name="map-pin"
                />
                <Text className="text-black dark:text-white font-medium text-base">
                  States
                </Text>
              </View>

              <MaterialIcons
                size={24}
                color={colorScheme === "light" ? "black" : "white"}
                name={statesOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"}
              />
            </View>
          )}
          onPress={() => (setStatesOpen(!statesOpen), setCategoriesOpen(false))}
        />
        {statesOpen && (
          <View className="ml-12">
            {stateLoading ? (
              <Text className="text-black dark:text-white">Loading...</Text>
            ) : stateError ? (
              <Text className="text-red-500">Failed to load States</Text>
            ) : (
              stateData
                ?.sort((a, b) => {
                  const nameA = a.name.toUpperCase();
                  const nameB = b.name.toUpperCase();

                  if (nameA < nameB) {
                    return -1;
                  }
                  if (nameA > nameB) {
                    return 1;
                  }
                  return 0;
                })
                .map((d) => (
                  <TouchableOpacity
                    key={d.stateId}
                    onPress={() => router.push(`/states/${d.name}`)}
                    className="py-3"
                  >
                    <Text className="text-black dark:text-white">{d.name}</Text>
                  </TouchableOpacity>
                ))
            )}
          </View>
        )}

        <DrawerItem
          style={{
            marginHorizontal: 0,
          }}
          labelStyle={{
            marginLeft: 0,
          }}
          // contentContainerStyle={{
          //   paddingRight: 0,
          //   paddingLeft: 0,
          // }}
          label={() => (
            <View className="flex-row justify-between items-center flex-1 ">
              <View className="flex flex-row gap-4 justify-center items-center ">
                <MaterialCommunityIcons
                  size={16}
                  color={colorScheme === "light" ? "black" : "white"}
                  name="tag-outline"
                />
                <Text className="text-black dark:text-white font-medium text-base">
                  Categories
                </Text>
              </View>

              <MaterialIcons
                size={24}
                color={colorScheme === "light" ? "black" : "white"}
                name={
                  categoriesOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"
                }
              />
            </View>
          )}
          onPress={() => (
            setCategoriesOpen(!categoriesOpen),
            setStatesOpen(false)
          )}
        />
        {/**
        Categories List
         */}
        {categoriesOpen && (
          <View className="ml-12">
            {categoryLoading ? (
              <Text className="text-black dark:text-white">Loading...</Text>
            ) : categoryError ? (
              <Text className="text-red-500">Failed to load categories</Text>
            ) : (
              categoryData?.data
                ?.sort((a, b) => {
                  const nameA = a.category.toUpperCase();
                  const nameB = b.category.toUpperCase();

                  if (nameA < nameB) {
                    return -1;
                  }
                  if (nameA > nameB) {
                    return 1;
                  }
                  return 0;
                })
                .map((d) => (
                  <TouchableOpacity
                    key={d._id}
                    onPress={() => router.push(`/categories/${d.slug}`)}
                    className="py-3"
                  >
                    <Text className="text-black dark:text-white">
                      {d.category}
                    </Text>
                  </TouchableOpacity>
                ))
            )}
          </View>
        )}
      </DrawerContentScrollView>

      {/* FOOTER */}
      <View className="p-6 gap-4 border-t border-border">
        <TouchableOpacity
          className="h-14 rounded-full border border-border items-center justify-center"
          onPress={() => router.navigate("/(auth)/sign-in")}
        >
          <Text className="text-black text-inter dark:text-white text-base font-bold">
            Log in
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="h-14 rounded-full bg-blue-600 items-center justify-center"
          onPress={() => router.push("/(auth)/sign-up")}
        >
          <Text className="text-white font-semibold text-base">
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
