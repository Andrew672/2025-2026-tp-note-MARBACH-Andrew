import React from "react";
import { View } from "react-native";
import { Searchbar } from "react-native-paper";

interface SearchProps {
  onSearch: (text: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [text, setText] = React.useState("");

  return (
    <View style={{ padding: 8 }}>
      <Searchbar
        placeholder="Rechercher une annonce"
        onChangeText={(newText) => {
          setText(newText);
          onSearch(newText);
        }}
        value={text}
        onIconPress={() => onSearch(text)}
        onSubmitEditing={() => onSearch(text)}
        accessibilityLabel="Barre de recherche"
      />
    </View>
  );
};

export default Search;
