import * as React from "react";
import { Button, Card, Text } from "react-native-paper";
import { Movie } from "../service/ExtractMoviesService";

function MovieDisplay({ movie }: { movie: Movie }) {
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
        <Button>Cancel</Button>
        <Button>Ok</Button>
      </Card.Actions>
    </Card>
  );
}
export default MovieDisplay;
