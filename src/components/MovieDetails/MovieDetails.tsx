import { useParams } from "react-router-dom";
import "./MovieDetails.css";

// Información temporal para probar la página de detalles.
const movies = {
  "1": {
    title: "Inception",
    year: 2010,
    duration: "2h 28min",
    genre: "Ciencia ficción, Acción",
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description:
      "Dom Cobb es un experto en el arte de extraer secretos del subconsciente durante el sueño. Su nueva misión consiste en implantar una idea en la mente de otra persona.",
  },
  "2": {
    title: "Interstellar",
    year: 2014,
    duration: "2h 49min",
    genre: "Ciencia ficción, Aventura",
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description:
      "Un grupo de exploradores viaja más allá de esta galaxia para descubrir si la humanidad tiene un futuro entre las estrellas.",
  },
  "3": {
    title: "The Dark Knight",
    year: 2008,
    duration: "2h 32min",
    genre: "Acción, Drama",
    rating: 9.0,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description:
      "Batman se enfrenta a una nueva amenaza que pondrá a prueba su compromiso con la justicia y la seguridad de Gotham.",
  },
};

function MovieDetails() {
  const { movieId } = useParams();

  const movie = movieId ? movies[movieId as keyof typeof movies] : undefined;

  if (!movie) {
    return (
      <section className="movie-details__not-found">
        <h2>Película no encontrada</h2>
        <p>No se encontró información para esta película.</p>
      </section>
    );
  }

  return (
    <section className="movie-details">
      {/* Información principal de la película */}
      <div className="movie-details__info">
        <img
          className="movie-details__poster"
          src={movie.poster}
          alt={`Póster de ${movie.title}`}
        />

        <div className="movie-details__content">
          <h2 className="movie-details__title">{movie.title}</h2>

          <div className="movie-details__metadata">
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <span>{movie.genre}</span>
          </div>

          <p className="movie-details__rating">★ {movie.rating} / 10</p>

          <h3>Sinopsis</h3>
          <p className="movie-details__description">{movie.description}</p>
        </div>
      </div>

      {/* Calificación del usuario */}
      <section className="movie-details__user-rating">
        <h3>Tu calificación</h3>

        <div className="movie-details__stars">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index}>★</span>
          ))}
        </div>
      </section>

      {/* Sección de comentarios */}
      <section className="movie-details__comments">
        <h3>Comentarios</h3>

        <form className="comments__form">
          <textarea
            className="comments__input"
            placeholder="Escribe tu opinión sobre esta película..."
            rows={4}
          />

          <button className="comments__button" type="button">
            Agregar comentario
          </button>
        </form>

        <div className="comments__list">
          <article className="comments__item">
            <h4>David Ramirez</h4>
            <p>
              Una excelente película, con una historia muy interesante y una
              gran fotografía.
            </p>
          </article>
        </div>
      </section>
    </section>
  );
}

export default MovieDetails;
