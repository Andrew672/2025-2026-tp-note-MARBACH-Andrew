import movies1 from '../assets/PopularMovies_p1.json';
import movies2 from '../assets/PopularMovies_p2.json';

export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  release_date: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
}

export default class ExtractMoviesService {
  static getAllMovies(): Movie[] {
    const list1 = (movies1.results as Movie[]) ?? [];
    const list2 = (movies2.results as Movie[]) ?? [];
    return [...list1, ...list2];
  }

  static getMovieById(id: number): Movie | undefined {
    const allMovies = this.getAllMovies();
    return allMovies.find(movie => movie.id === id);
  }


}
