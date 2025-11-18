import "./global.css";

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Provider } from "react-redux";
import store from "./store";
import { Provider as PaperProvider, DefaultTheme } from "react-native-paper";

import { HomeScreen } from "./components/HomeScreen/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { FavoritesScreen } from "./components/Favorites/FavoritesScreen";
import JobDetailScreen from "./components/JobDetail/JobDetailScreen";
import BottomNav from "./components/BottomNav/BottomNav";

import { RootStackParamList } from "./navigation/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: "#0A84FF",
      accent: "#FFD166",
    },
  };
  return (
    <Provider store={store}>
      <PaperProvider theme={theme}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <NavigationContainer>
            <>
              <Stack.Navigator initialRouteName="Home">
                <Stack.Screen
                  name="Home"
                  component={HomeScreen}
                  options={{ title: "Liste des Annonces" }}
                />
                <Stack.Screen
                  name="JobDetail"
                  component={JobDetailScreen}
                  options={{ title: "Annonce" }}
                />
                <Stack.Screen
                  name="Favorites"
                  component={FavoritesScreen}
                  options={{
                    title: "Annonces favorites",
                    headerBackTitle: "Retour",
                  }}
                />
              </Stack.Navigator>

              <BottomNav />
            </>
          </NavigationContainer>
        </GestureHandlerRootView>
      </PaperProvider>
    </Provider>
  );
}
