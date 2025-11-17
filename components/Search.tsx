import React from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { Button } from "react-native";

interface SearchProps {
  onSearch: (text: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [text, onChangeText] = React.useState("");

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 16,
            marginTop: 0,
          }}
        >
          <TextInput
            style={{
              height: 40,
              padding: 5,
              borderColor: "gray",
              borderWidth: 1,
              flex: 1,
              marginRight: 8,
            }}
            placeholder="un placeholderaz"
            onChangeText={(newText) => onChangeText(newText)}
            defaultValue={text}
          />
          <TouchableOpacity
            style={{
              backgroundColor: "green",
              borderRadius: 5,
              alignItems: "center",
            }}
            onPress={() => onSearch(text)}
          >
            <Button
              title="Rechercher"
              onPress={() => onSearch(text)}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderWidth: 1,
    padding: 10,
  },
});

export default Search;
