import * as FileSystem from "expo-file-system";
import { Alert } from "react-native";

export const downloadFile = async () => {
  const fileUrl = "https://example.com/sample.pdf";
  const fileName = "sample.pdf";
  const localUri = FileSystem.Directory.pickDirectoryAsync + fileName;

  try {
    const { uri } = await FileSystem.downloadAsync(fileUrl, localUri);
    console.log("Downloaded to:", uri);
    Alert.alert("Success", "File downloaded!");
  } catch (error) {
    console.error(error);
    Alert.alert("Error", "Download failed.");
  }
};
