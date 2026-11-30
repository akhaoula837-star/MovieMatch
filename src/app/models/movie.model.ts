
export interface Movie {
  id: number;
  title: string;
  overview: string;
  releaseDate: string;
  genreIds: number[];
  actorIds: number[];
  posterPath: string;
  source: 'tmdb' | 'admin';
  createdAt: Date;
}
