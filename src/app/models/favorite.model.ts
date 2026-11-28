export interface Favorite {
  id: string;
  userId: string;
  movieId: number;
  source: 'tmdb' | 'admin';
  addedAt: Date;
}