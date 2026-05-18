// import {
//   DrawerContentComponentProps,
//   DrawerContentScrollView,
//   DrawerItem,
// } from "@react-navigation/drawer";
// import { Text, TouchableOpacity, View } from "react-native";

// export default function CustomDrawerContent(
//   props: DrawerContentComponentProps,
// ) {
//   return (
//     <View className="flex-1 bg-background">
//       {/* DRAWER HEADER */}
//       <View className="pt-2 px-6 pb-6 border-b border-zinc-800">
//         <View className="flex-row items-center justify-between">
//           <Text className="text-primary text-3xl font-bold">Gyapak.in</Text>

//           <View className="flex-row items-center gap-4">
//             <TouchableOpacity>
//               <Moon color="white" size={22} />
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => props.navigation.closeDrawer()}>
//               <X color="white" size={24} />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>

//       {/* SCROLLABLE CONTENT */}
//       <DrawerContentScrollView
//         {...props}
//         contentContainerStyle={{
//           paddingTop: 20,
//         }}
//       >
//         <DrawerItem
//           label="Home"
//           onPress={() => props.navigation.navigate("(tabs)")}
//         />

//         <View className="h-[1px] bg-zinc-800 mx-4 my-2" />

//         <DrawerItem
//           label="States"
//           onPress={() => props.navigation.navigate("states")}
//         />

//         <DrawerItem
//           label="Notifications"
//           onPress={() => props.navigation.navigate("notifications")}
//         />

//         <DrawerItem
//           label="Categories"
//           onPress={() => props.navigation.navigate("categories")}
//         />
//       </DrawerContentScrollView>

//       {/* FOOTER */}
//       <View className="p-6 gap-4 border-t border-border">
//         <TouchableOpacity className="h-14 rounded-full border border-border items-center justify-center">
//           <Text className="text-foreground text-base">Log in</Text>
//         </TouchableOpacity>

//         <TouchableOpacity className="h-14 rounded-full bg-violet-600 items-center justify-center">
//           <Text className="text-foreground font-semibold text-base">
//             Get Started
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }
