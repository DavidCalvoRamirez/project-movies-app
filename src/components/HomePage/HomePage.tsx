import "./HomePage.css";
import MovieCard from "./MovieCard/MovieCard";

export default function HomePage() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    },
    {
      id: 2,
      title: "Interstellar",
      year: 2014,
      rating: 8.7,
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    },
    {
      id: 3,
      title: "The Dark Knight",
      year: 2008,
      rating: 9.0,
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    },
  ];
  return (
    <section className="homepage">
      <div className="homepage__intro">
        <h2 className="homepage__title">Explora el mundo del cine</h2>
        <p className="homePage__description">
          Descubre películas, conoce nuevas historias y comparte tus opiniones.
        </p>
      </div>
      <div className="homepage__catalog">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
