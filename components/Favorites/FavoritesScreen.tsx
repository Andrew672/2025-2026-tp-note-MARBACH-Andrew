import { ScrollView } from "react-native-gesture-handler";
import { Text } from "react-native-paper";
import { Movie } from "../../service/ExtractMoviesService";
import MovieDisplay from "../MovieDetail/MovieDisplay";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

export function FavoritesScreen() {
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );

  const renderMovies = (movies: Movie[]) => {
    return movies.map((movie) => <MovieDisplay key={movie.id} movie={movie} />);
  };

  return (
    <ScrollView>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          textAlign: "center",
          marginVertical: 16,
        }}
      >
        Liste des Favoris
      </Text>
      {favorites.length === 0 ? (
        <Text style={{ textAlign: "center" }}>Aucun film en favoris</Text>
      ) : (
        renderMovies(favorites)
      )}
    </ScrollView>
  );
}
