import React from "react";
import { View, Text, Button } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { addFavorite, removeFavorite } from "../../store/favoritesSlice";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

interface MovieProps {
  id: string;
  title: string;
  vote_average: number;
  overview: string;
  release_date: string;
  poster_path: string;
}

type RootStackParamList = {
  Home: undefined;
  MovieDetail: { movie: MovieProps };
};

type Props = NativeStackScreenProps<RootStackParamList, "MovieDetail">;

export default function MovieDetailScreen({ route, navigation }: Props) {
  const { movie } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );
  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 8 }}>
        {movie.title}
      </Text>
      <Text style={{ color: "orange", marginBottom: 8 }}>
        Note : {movie.vote_average}
      </Text>
      <Text style={{ color: "gray", marginBottom: 16 }}>{movie.overview}</Text>
      <Button title="Retour" onPress={() => navigation.goBack()} />
      {isFavorite ? (
        <Button
          title="Supprimer des Favoris"
          color="red"
          onPress={() => dispatch(removeFavorite(movie.id))}
        />
      ) : (
        <Button
          title="Ajouter aux Favoris"
          color="green"
          onPress={() => dispatch(addFavorite(movie))}
        />
      )}
    </View>
  );
}
