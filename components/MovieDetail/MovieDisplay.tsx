import * as React from "react";
import {
  Avatar,
  AvatarIconProps,
  Button,
  Card,
  Text,
} from "react-native-paper";

const LeftContent = (props: AvatarIconProps) => (
  <Avatar.Icon {...props} icon="folder" />
);

interface MovieProps {
  id: string;
  title: string;
  vote_average: number;
  overview: string;
  release_date: string;
  poster_path: string;
}

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Movie } from "../../service/ExtractMoviesService";

type RootStackParamList = {
  Home: undefined;
  MovieDetail: { movie: Movie };
};

function MovieDisplay({ movie }: { movie: Movie }) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <Card
      style={{
        marginBottom: 24,
        padding: 16,
        backgroundColor: "#f2f2f2",
        borderRadius: 8,
      }}
    >
      <Card.Content>
        <Text variant="titleLarge">{movie.title}</Text>
        <Text variant="bodyMedium">{movie.overview}</Text>
      </Card.Content>

      <Card.Cover
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
      />

      <Card.Actions>
        <Button onPress={() => navigation.navigate("MovieDetail", { movie })}>
          Voir +
        </Button>
      </Card.Actions>
    </Card>
  );
}
export default MovieDisplay;
