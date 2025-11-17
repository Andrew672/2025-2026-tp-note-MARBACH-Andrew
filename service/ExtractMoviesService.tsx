import movies1 from "../assets/PopularMovies_p1.json";
import movies2 from "../assets/PopularMovies_p2.json";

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

export function getAllMovies(): Movie[] {
  const list1 = (movies1.results as Movie[]) ?? [];
  const list2 = (movies2.results as Movie[]) ?? [];
  return [...list1, ...list2];
}

export function getMovieById(id: number): Movie | undefined {
  const allMovies = getAllMovies();
  return allMovies.find((movie) => movie.id === id);
}

export function searchMovies(query: string): Movie[] {
  const allMovies = getAllMovies();
  const lowerCaseQuery = query.toLowerCase();
  return allMovies.filter((movie) =>
    movie.title.toLowerCase().includes(lowerCaseQuery),
  );
}

const ExtractMoviesService = {
  getAllMovies,
  getMovieById,
  searchMovies,
};

export default ExtractMoviesService;
