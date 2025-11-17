import * as React from 'react';
import { Avatar, Button, Card, Text } from 'react-native-paper';

const LeftContent = props => <Avatar.Icon {...props} icon="folder" />


interface MovieProps {
    id: string;
    title: string;
    vote_average: number;
    overview: string;
    release_date: string;
    poster_path: string;
    
}

function MovieDisplay({ movie }: { movie: MovieProps }) {
   
    return (
        <Card style={{ marginBottom: 24, padding: 16, backgroundColor: '#f2f2f2', borderRadius: 8 }}>
            <Card.Content>
                <Text variant="titleLarge">{movie.title}</Text>
                <Text variant="bodyMedium">{movie.overview}</Text>
            </Card.Content>

            <Card.Cover source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }} />

            <Card.Actions>
                <Button>Cancel</Button>
                <Button>Ok</Button>
            </Card.Actions>
    
        </Card>
    );

}
export default MovieDisplay;