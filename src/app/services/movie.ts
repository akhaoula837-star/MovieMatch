
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// Structure d'un film
export interface MovieItem {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
}

// Structure de la réponse TMDB
export interface MovieResponse {
  page: number;
  results: MovieItem[];
  total_pages: number;
  total_results: number;
}

// Détails d'un film
export interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: {
    id: number;
    name: string;
  }[];
}
export interface MovieCredits {
  id: number;
  cast: {
    id: number;
    name: string;
    character: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'https://api.themoviedb.org/3';

  private headers = new HttpHeaders({
Authorization: `Bearer ${environment.tmdbToken}`,    accept: 'application/json'
  });

  constructor(private http: HttpClient) {}

  // 1. Récupérer les films populaires
  getPopularMovies(page: number = 1): Observable<MovieResponse> {

    const params = new HttpParams()
      .set('page', page)
      .set('language', 'en-US');

    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/popular`,
      {
        headers: this.headers,
        params: params
      }
    );
  }

  // 2. Rechercher un film
  searchMovies(query: string): Observable<MovieResponse> {

    const params = new HttpParams()
      .set('query', query)
      .set('language', 'en-US');

    return this.http.get<MovieResponse>(
      `${this.apiUrl}/search/movie`,
      {
        headers: this.headers,
        params: params
      }
    );
  }

  // 3. Récupérer les détails d'un film
  getMovieDetails(movieId: number): Observable<MovieDetails> {

    const params = new HttpParams()
      .set('language', 'en-US');

    return this.http.get<MovieDetails>(
      `${this.apiUrl}/movie/${movieId}`,
      {
        headers: this.headers,
        params: params
      }
    );
  }

  // 4. Récupérer les films similaires
  getSimilarMovies(movieId: number): Observable<MovieResponse> {

    return this.http.get<MovieResponse>(
      `${this.apiUrl}/movie/${movieId}/similar`,
      {
        headers: this.headers
      }
    );
  }
  // Récupérer les acteurs d'un film
getMovieCredits(movieId: number): Observable<MovieCredits> {
  return this.http.get<MovieCredits>(
    `${this.apiUrl}/movie/${movieId}/credits`,
    {
      headers: this.headers
    }
  );
}

}
