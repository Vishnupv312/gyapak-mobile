import React from "react";
import { View, Image } from "react-native";
import { useAppTheme } from "@/src/theme/theme";

type PageProps = {
  image: string;
};

const BannerImage: React.FC<PageProps> = ({ image }) => {
  const { colors } = useAppTheme();

  if (!image) return null;

  return (
    <View className="w-full mb-4 rounded-2xl overflow-hidden border" style={{ borderColor: colors.border }}>
      <Image
        source={{ uri: image }}
        alt="Banner Image"
        className="w-full h-48"
        resizeMode="cover"
      />
    </View>
  );
};

export default BannerImage;
