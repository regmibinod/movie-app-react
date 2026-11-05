import "../styles/movieCard.css";
import { useNavigate } from "react-router-dom";
function MovieCard({ movie, isFavourite, toggleFavourite }) {
  const { title, rating, year, image, id } = movie;
  const navigate = useNavigate();
  const fav = isFavourite(id);
  return (
    <div className="movie-card" onClick={()=>navigate(`/movie/${id}`)}>
      <button
        className="favorite-toggle"
        onClick={(event) => {
          event.stopPropagation();
          toggleFavourite(movie);
        }}
        aria-label={fav ? "Remove from favorites" : "Add to favorites"}
      >
        {fav ? "♥" : "♡"}
      </button>
      <img src={image} alt={title} />

      <div className="movie-content">
        <h2> {title}</h2>

        <div className="movie-meta">
          <p>⭐ {rating}</p>
          <p>📅 Release : {year}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
