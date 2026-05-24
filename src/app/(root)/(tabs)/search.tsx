import SearchBar from "@/src/components/shared/SearchBar";
import { useState } from "react";
import { View } from "react-native";
const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <View className="px-3 pt-4">
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
    </View>
  );
};

export default SearchPage;
