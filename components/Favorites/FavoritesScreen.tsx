import { StyleSheet, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import ExtractMoviesService from "../../service/ExtractMoviesService";
import { useEffect, useState } from "react";
import MovieDisplay from "../MovieDetail/MovieDisplay";
import { useSelector } from 'react-redux';
import { RootState } from '../../store';



export function FavoritesScreen() {

    const favorites = useSelector((state: RootState) => state.favorites.favorites);

   const renderMovies = (movies: any[]) => {
    return movies.map(movie => (
      <MovieDisplay key={movie.id} movie={movie} />
    ))};

  

  return (
     <SafeAreaView style={{flex: 1}}>
          <ScrollView style={styles.container}>
            <Text style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginVertical: 16}}>Liste des Favoris</Text>
            {favorites.length === 0 ? (
                <Text style={{textAlign: 'center'}}>Aucun film en favoris</Text>
            ) : (
                renderMovies(favorites)
            )}
            
          </ScrollView>
        </SafeAreaView>
  );
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 16,
  },
  rowOne: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTwo: {
    flex: 1,
  },
  rowThree: {
    flex: 2,
    width: '100%',
    alignItems: 'center',
    marginHorizontal: 0,
    justifyContent: 'center',
  }
});

