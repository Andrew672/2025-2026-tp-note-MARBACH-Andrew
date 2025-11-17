import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import ExtractMoviesService from "../../service/ExtractMoviesService";
import { useEffect, useState } from "react";
import MovieDisplay from "../MovieDetail/MovieDisplay";
import { useSelector } from 'react-redux';
import { RootState } from '../../store';


import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

// Define your stack param list to include 'Favorites'
type RootStackParamList = {
  Home: undefined;
  Favorites: undefined;
  // add other routes here if needed
};

export function HomeScreen() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const favorites = useSelector((state: RootState) => state.favorites.favorites);


    const allMovies = ExtractMoviesService.getAllMovies();

    const [movies, setMovies] = useState<any[]>([]);

  useEffect(() => {
    const allMovies = ExtractMoviesService.getAllMovies();
    setMovies(allMovies);
  }, []);
  

   const renderMovies = (movies: any[]) => {
    return movies.map(movie => (
      <MovieDisplay key={movie.id} movie={movie} />
  ))};

  

  return (
     <SafeAreaView style={{flex: 1}}>
          <ScrollView style={styles.container}>
            <Text style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginVertical: 16}}>Liste Films</Text>

            <TouchableOpacity style={{
                backgroundColor: 'green',
                borderRadius: 10,
                alignItems: 'center',
                padding: 10,
                marginBottom: 10,
                marginHorizontal: 100,
            }}

                onPress={() => {
                    navigation.navigate('Favorites');
                }
            }
            >
                <Text style={{ color: 'white' }}>Voir les favoris : {favorites.length} </Text>
            </TouchableOpacity>


            {renderMovies(movies)}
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

