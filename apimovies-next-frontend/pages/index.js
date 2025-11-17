import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import styles from "../styles/Home.module.css";
import Navbar from "../components/Navbar";


export default function Home() {
  const [movies, setMovies] = useState([]);

  const fetchMovies = async () => {
    const res = await fetch("http://localhost:4000/movies");
    const data = await res.json();
    setMovies(data.movies);
  };

  const deleteMovie = async (id) => {
    if (confirm("Tem certeza que deseja excluir este filme?")) {
      await fetch(`http://localhost:4000/movies/${id}`, { method: "DELETE" });
      fetchMovies();
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return (
    <>
    <Navbar/>
    <main className={styles.main}>
      <div className={styles.grid}>
        {movies.length === 0 ? (
          <p>Nenhum filme encontrado.</p>
        ) : (
          movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} onDelete={deleteMovie} />
          ))
        )}
      </div>
    </main>
    </>
  );
}
