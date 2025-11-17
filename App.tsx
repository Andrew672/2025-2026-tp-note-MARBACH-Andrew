import "./global.css";

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MovieProps } from "./store/types";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";
import store from "./store";
import { Provider as PaperProvider, DefaultTheme } from "react-native-paper";

import { HomeScreen } from "./components/HomeScreen/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { FavoritesScreen } from "./components/Favorites/FavoritesScreen";
import MovieDetailScreen from "./components/MovieDetail/MovieDetailScreen";

type RootStackParamList = {
  Home: undefined;
  MovieDetail: { movie: MovieProps };
  Favorites: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: "#0A84FF", // change this value to pick a different primary color
      // accent is deprecated in v5 but kept for compatibility
      accent: "#FFD166",
    },
  };
  return (
    <Provider store={store}>
      <PaperProvider theme={theme}>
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
      </PaperProvider>
    </Provider>
  );
}
