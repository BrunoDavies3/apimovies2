import MovieCard from './MovieCard'
import styles from '../styles/MovieList.module.css'

export default function MovieList({ movies }) {
  if (!movies || movies.length === 0) {
    return <p className={styles.empty}>Nenhum filme encontrado.</p>
  }

  return (
    <div className={styles.grid}>
      {movies.map((m) => (
        <MovieCard key={m._id || m.id} movie={m} />
      ))}
    </div>
  )
}
