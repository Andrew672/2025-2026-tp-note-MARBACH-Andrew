import "./global.css";

import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import Personne from "./components/personne";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MovieProps } from "./store/types";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";
import store from "./store";

import { HomeScreen } from "./components/HomeScreen/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { FavoritesScreen } from "./components/Favorites/FavoritesScreen";
import MovieDetailScreen from "./components/MovieDetail/MovieDetailScreen";

const data: Array<Personne> = [
  { id: "1", nom: "Dupont", prenom: "Jean" },
  { id: "2", nom: "Durand", prenom: "Paul" },
  { id: "3", nom: "Martin", prenom: "Pierre" },
  { id: "4", nom: "Bernard", prenom: "Jacques" },
  { id: "5", nom: "Petit", prenom: "Michel" },
];

type RootStackParamList = {
  Home: undefined;
  MovieDetail: { movie: MovieProps };
  Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: "Liste des films" }}
            />
            <Stack.Screen
              name="MovieDetail"
              component={MovieDetailScreen}
              options={{ title: "Détail du film" }}
            />
            <Stack.Screen
              name="Favorites"
              component={FavoritesScreen}
              options={{ title: "Films favoris" }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </GestureHandlerRootView>
    </Provider>
  );
}
