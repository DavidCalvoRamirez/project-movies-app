import "./MovieCard.css";
import { Link } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  poster: string;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link to={`/movies/${movie.id}`} className="movie-card__link">
      <article className="movie-card">
        <img
          className="movie-card__poster"
          src={movie.poster}
          alt={`Póster de ${movie.title}`}
        />

        <div className="movie-card__info">
          <h3 className="movie-card__title">{movie.title}</h3>

          <div className="movie-card__details">
            <span>{movie.year}</span>
            <span className="movie-card__rating">★ {movie.rating}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
