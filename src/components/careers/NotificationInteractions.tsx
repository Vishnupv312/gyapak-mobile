import React, { useState } from "react";
import { View, Text, TouchableOpacity, Share, Alert } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useAppTheme } from "@/src/theme/theme";

interface NotificationInteractionsProps {
  postId: string;
  initialLikeCount?: number;
  title: string;
  onCommentPress?: () => void;
}

const NotificationInteractions = ({
  postId,
  initialLikeCount = 0,
  title,
  onCommentPress,
}: NotificationInteractionsProps) => {
  const { colors } = useAppTheme();
  
  // Stateful states for like and save
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);

  const handleLike = () => {
    setIsLiked((prev) => {
      const next = !prev;
      setLikeCount((c) => (next ? c + 1 : c - 1));
      return next;
    });
  };

  const handleSave = () => {
    setIsSaved((prev) => {
      const next = !prev;
      Alert.alert(
        "Notification Saved",
        next ? "Added to your saved notifications!" : "Removed from saved."
      );
      return next;
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: title,
        message: `Check out this government job alert: ${title}`,
      });
    } catch (error) {
      console.error("Error sharing notification:", error);
    }
  };

  return (
    <View
      className="flex-row flex-wrap items-center justify-around py-3.5 border-y my-4 gap-2"
      style={{ borderColor: colors.border }}
    >
      {/* Like */}
      <TouchableOpacity
        onPress={handleLike}
        activeOpacity={0.7}
        className="flex-row items-center gap-2 px-4 py-2 rounded-full"
        style={{
          backgroundColor: isLiked ? `${colors.destructive}15` : colors.elevatedCard,
        }}
      >
        <MaterialCommunityIcons
          name={isLiked ? "heart" : "heart-outline"}
          size={18}
          color={isLiked ? colors.destructive : colors.muted}
        />
        <Text
          className="text-xs font-semibold"
          style={{ color: isLiked ? colors.destructive : colors.foreground }}
        >
          {likeCount > 0 ? likeCount : "Like"}
        </Text>
      </TouchableOpacity>

      {/* Save */}
      <TouchableOpacity
        onPress={handleSave}
        activeOpacity={0.7}
        className="flex-row items-center gap-2 px-4 py-2 rounded-full"
        style={{
          backgroundColor: isSaved ? `${colors.primary}15` : colors.elevatedCard,
        }}
      >
        <MaterialCommunityIcons
          name={isSaved ? "bookmark" : "bookmark-outline"}
          size={18}
          color={isSaved ? colors.primary : colors.muted}
        />
        <Text
          className="text-xs font-semibold"
          style={{ color: isSaved ? colors.primary : colors.foreground }}
        >
          {isSaved ? "Saved" : "Save"}
        </Text>
      </TouchableOpacity>

      {/* Comment */}
      <TouchableOpacity
        onPress={onCommentPress}
        activeOpacity={0.7}
        className="flex-row items-center gap-2 px-4 py-2 rounded-full"
        style={{ backgroundColor: colors.elevatedCard }}
      >
        <MaterialCommunityIcons name="message-text-outline" size={18} color={colors.muted} />
        <Text className="text-xs font-semibold" style={{ color: colors.foreground }}>
          Comment
        </Text>
      </TouchableOpacity>

      {/* Share */}
      <TouchableOpacity
        onPress={handleShare}
        activeOpacity={0.7}
        className="flex-row items-center gap-2 px-4 py-2 rounded-full"
        style={{ backgroundColor: colors.elevatedCard }}
      >
        <MaterialCommunityIcons name="share-variant-outline" size={18} color={colors.muted} />
        <Text className="text-xs font-semibold" style={{ color: colors.foreground }}>
          Share
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default NotificationInteractions;
