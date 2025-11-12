import styles from "../styles/MovieCard.module.css";

export default function MovieCard({ movie, onDelete }) {
  return (
    <div className={styles.card}>
      <img
        src={movie.image || "/default-movie.jpg"}
        alt={movie.title}
        className={styles.image}
      />
      <h3>{movie.title}</h3>
      <p><strong>Ano:</strong> {movie.year}</p>
      <p><strong>Gênero:</strong> {movie.genre}</p>
      <p><strong>Ingressos vendidos:</strong> {movie.ticket.toLocaleString()}</p>
      
      <button
        className={styles.deleteButton}
        onClick={() => onDelete(movie._id)}
      >
        🗑 Excluir
      </button>
    </div>
  );
}
