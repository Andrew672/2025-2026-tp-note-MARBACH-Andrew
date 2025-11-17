import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Text, Button } from "react-native-paper";
import ExtractMoviesService, {
  Movie,
} from "../../service/ExtractMoviesService";
import { useEffect, useState } from "react";
import MovieDisplay from "../MovieDetail/MovieDisplay";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import Search from "../Search";

type RootStackParamList = {
  Home: undefined;
  Favorites: undefined;
};

export function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );

  const [movies, setMovies] = useState<Movie[]>([]);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    const allMovies = ExtractMoviesService.getAllMovies();
    console.log("size movies:", allMovies.length);
    setMovies(allMovies);
  }, []);

  const renderMovies = (movies: Movie[]) => {
    return movies.map((movie) => <MovieDisplay key={movie.id} movie={movie} />);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginVertical: 12,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Liste Films</Text>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Favorites")}
          labelStyle={{ fontSize: 14 }}
          icon="heart"
          compact={true}
        >
          Favoris ({favorites.length})
        </Button>
      </View>

      <Search
        onSearch={(q) => {
          setQuery(q);
          if (q.trim() === "") {
            setMovies(ExtractMoviesService.getAllMovies());
          } else {
            const filteredMovies = ExtractMoviesService.searchMovies(q);
            setMovies(filteredMovies);
          }
        }}
      />

      {query.trim() !== "" && (
        <Text style={{ textAlign: "center", marginVertical: 8 }}>
          Films trouvés: {movies.length}
        </Text>
      )}

      {renderMovies(movies)}
    </ScrollView>
  );
}
