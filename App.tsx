import "./global.css"

import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import Personne from "./components/personne";
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import store from './store';

import { HomeScreen } from "./components/HomeScreen/HomeScreen";
import { NavigationContainer } from "@react-navigation/native";
import { FavoritesScreen } from "./components/Favorites/FavoritesScreen";



const data : Array<Personne> = [
  {id: "1", nom: "Dupont", prenom: "Jean"},
  {id: "2", nom: "Durand", prenom: "Paul"},
  {id: "3", nom: "Martin", prenom: "Pierre"},
  {id: "4", nom: "Bernard", prenom: "Jacques"},
  {id: "5", nom: "Petit", prenom: "Michel"},
];

const Stack = createNativeStackNavigator();


export default function App() {


  const [personnes, setPersonnes] = useState<Array<Personne>>(data);
  const [filtered, setFiltered] = useState<Array<Personne>>(data);


  const handleSearch = (text: string) => {
    const lower = text.toLowerCase();
    setFiltered(
      personnes.filter(
        p => p.nom.toLowerCase().includes(lower) || p.prenom.toLowerCase().includes(lower)
      )
    );
  };

  



  const handleAdd = (personne: Personne) => {
    const newList = [...personnes, personne];
    setPersonnes(newList);
    setFiltered(newList);
  };
  



 

  return (
    // <SafeAreaView style={{paddingTop: 20, flex: 1}}>
    //   <View style={styles.container}>
    //     <Text style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginVertical: 16}}>Liste des personnes</Text>
    //     <Search onSearch={handleSearch} />
    //     <View style={styles.rowTwo}>
    //       <PersonneList personnes={filtered} />
    //     </View>
    //     <View style={[styles.rowThree, {width: '100%', alignItems: 'stretch', justifyContent: 'flex-start'}]}>
    //       <AddPeople onAdd={handleAdd} />
    //     </View>
    //   </View>
    // </SafeAreaView>

    // TP2
   
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={HomeScreen} options={{title: "Liste des films"}}/>
            <Stack.Screen name="MovieDetail" component={require('./components/MovieDetail/MovieDetailScreen').default} options={{ title: 'Détail du film' }} />
            <Stack.Screen name="Favorites" component={FavoritesScreen} options={{title: "Films favoris"}}/>
          </Stack.Navigator>
        </NavigationContainer>
      </GestureHandlerRootView>
    </Provider>

  );
}


