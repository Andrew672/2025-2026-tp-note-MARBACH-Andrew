import React from "react";
import { View, StyleSheet } from "react-native";
import { Button, Badge } from "react-native-paper";
import { useNavigation, StackActions } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/types";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

export default function BottomNav() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );

  return (
    <View style={styles.navbar} pointerEvents="box-none">
      <Button
        icon="briefcase"
        mode="text"
        onPress={() => navigation.dispatch(StackActions.popToTop())}
      >
        Annonces
      </Button>

      <View style={{ position: "relative" }}>
        <Button
          icon="heart"
          mode="text"
          onPress={() => navigation.navigate("Favorites")}
        >
          Favoris
        </Button>
        <Badge size={18} style={styles.badge}>
          {favorites.length}
        </Badge>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 56,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -10,
  },
});
