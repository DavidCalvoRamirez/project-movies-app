import { Route, Routes } from "react-router-dom";
import HomePage from "../HomePage/HomePage";
import AboutPage from "../AboutPage/AboutPage";
import MovieDetails from "../MovieDetails/MovieDetails";

export default function Main() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies/:movieId" element={<MovieDetails />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </>
  );
}
