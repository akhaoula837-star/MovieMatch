
export interface MatchingProfile {
  userId: string;
  nom: string;
  prenom: string;
  favoriteMovieIds: number[];
  genreIds: number[];
  actorIds: number[];
  favoriteYears: number[];
  isActive: boolean;
  updatedAt: Date;
}
