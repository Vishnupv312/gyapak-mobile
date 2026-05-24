import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAppTheme } from "@/src/theme/theme";

type DocumentImagesProps = {
  images: string[] | null;
  title?: string;
};

export default function DocumentImages({ images, title = "document.pdf" }: DocumentImagesProps) {
  const { colors } = useAppTheme();
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) return null;

  const total = images.length;
  const goTo = (i: number) => setCurrent(Math.max(0, Math.min(i, total - 1)));

  return (
    <View
      className="w-full overflow-hidden rounded-2xl border mb-4"
      style={{ borderColor: colors.border, backgroundColor: colors.card }}
    >
      {/* Toolbar */}
      <View
        className="flex-row items-center justify-between px-4 py-3 border-b"
        style={{
          borderBottomColor: colors.border,
          backgroundColor: colors.elevatedCard,
        }}
      >
        <View className="flex-row items-center gap-2 flex-1 mr-2">
          <MaterialCommunityIcons name="file-document-outline" size={16} color={colors.muted} />
          <Text
            className="text-[13px] font-semibold flex-1"
            numberOfLines={1}
            style={{ color: colors.foreground }}
          >
            {title}
          </Text>
          <View
            className="rounded-full px-2 py-0.5 border"
            style={{
              backgroundColor: colors.background,
              borderColor: colors.border,
            }}
          >
            <Text className="text-[10px] font-medium" style={{ color: colors.muted }}>
              {total} {total === 1 ? "page" : "pages"}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-1.5">
          <Text className="text-xs mr-2" style={{ color: colors.muted }}>
            {current + 1} / {total}
          </Text>
          
          <TouchableOpacity
            disabled={current === 0}
            onPress={() => goTo(current - 1)}
            className="w-8 h-8 items-center justify-center rounded-lg border"
            style={{
              borderColor: colors.border,
              backgroundColor: colors.background,
              opacity: current === 0 ? 0.3 : 1,
            }}
          >
            <MaterialCommunityIcons name="chevron-left" size={18} color={colors.foreground} />
          </TouchableOpacity>

          <TouchableOpacity
            disabled={current === total - 1}
            onPress={() => goTo(current + 1)}
            className="w-8 h-8 items-center justify-center rounded-lg border"
            style={{
              borderColor: colors.border,
              backgroundColor: colors.background,
              opacity: current === total - 1 ? 0.3 : 1,
            }}
          >
            <MaterialCommunityIcons name="chevron-right" size={18} color={colors.foreground} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Page canvas */}
      <View
        className="items-center justify-center p-4"
        style={{ backgroundColor: colors.background }}
      >
        <View
          className="relative w-full rounded-xl border overflow-hidden"
          style={{ borderColor: colors.border, backgroundColor: colors.card }}
        >
          <Image
            key={current}
            source={{ uri: images[current] }}
            alt={`Page ${current + 1}`}
            className="w-full h-80"
            resizeMode="contain"
          />
          <View
            className="absolute bottom-3 right-3 border rounded-full px-2.5 py-0.5"
            style={{
              backgroundColor: colors.elevatedCard,
              borderColor: colors.border,
            }}
          >
            <Text className="text-[10px]" style={{ color: colors.muted }}>
              Page {current + 1} of {total}
            </Text>
          </View>
        </View>
      </View>

      {/* Thumbnail strip */}
      {total > 1 && (
        <View
          className="px-4 py-3 border-t"
          style={{
            borderTopColor: colors.border,
            backgroundColor: colors.elevatedCard,
          }}
        >
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-2">
              {images.map((src, i) => {
                const isActive = i === current;
                return (
                  <TouchableOpacity
                    key={i}
                    activeOpacity={0.8}
                    onPress={() => goTo(i)}
                    className="w-12 h-16 rounded overflow-hidden border-2"
                    style={{
                      borderColor: isActive ? colors.primary : colors.border,
                      opacity: isActive ? 1 : 0.6,
                    }}
                  >
                    <Image
                      source={{ uri: src }}
                      alt={`Page ${i + 1}`}
                      className="w-full h-full"
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
}
