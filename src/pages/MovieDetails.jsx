

// export default MovieDetails;
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../api/movieApi";

function MovieDetails({ toggleFavourite, isFavourite }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  const favStatus = isFavourite(movie.id);

  return (
    <div className="details-container">
      {/* Backdrop Banner */}
      {movie.backdrop_path && (
        <div
          className="backdrop-banner"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`,
          }}
        >
          <div className="backdrop-overlay">
            <h1>{movie.title}</h1>
            <p className="tagline">{movie.tagline}</p>
          </div>
        </div>
      )}

      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="back-btn">
        ⬅ Back
      </button>

      <div className="details-content">
        {/* Poster */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="movie-poster"
        />

        <div className="movie-info">
          {/* Title */}
          <h2>{movie.title}</h2>

          {/* Tagline */}
          {movie.tagline && <p className="tagline">"{movie.tagline}"</p>}

          {/* Overview */}
          <h3>Overview</h3>
          <p>{movie.overview}</p>

          {/* Genres */}
          <h3>Genres</h3>
          <div className="genres">
            {movie.genres.map((g) => (
              <span key={g.id} className="genre-chip">
                {g.name}
              </span>
            ))}
          </div>

          {/* Rating */}
          <p>
            <strong>Rating:</strong> ⭐ {movie.vote_average}
          </p>

          {/* Release Date */}
          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>

          {/* Runtime */}
          <p>
            <strong>Runtime:</strong> {Math.floor(movie.runtime / 60)}h{" "}
            {movie.runtime % 60}m
          </p>

          {/* Budget & Revenue */}
          <h3>Financial</h3>
          <p>
            <strong>Budget:</strong> ${movie.budget.toLocaleString()}
          </p>
          <p>
            <strong>Revenue:</strong> ${movie.revenue.toLocaleString()}
          </p>

          {/* Production Companies */}
          <h3>Production Companies</h3>
          <div className="companies">
            {movie.production_companies.map((pc) => (
              <div key={pc.id} className="company-item">
                {pc.logo_path && (
                  <img
                    src={`https://image.tmdb.org/t/p/w200${pc.logo_path}`}
                    alt={pc.name}
                    className="company-logo"
                  />
                )}
                <p>{pc.name}</p>
              </div>
            ))}
          </div>

          {/* Languages */}
          <h3>Languages</h3>
          <div className="languages">
            {movie.spoken_languages.map((lang) => (
              <span key={lang.iso_639_1}>{lang.english_name}</span>
            ))}
          </div>

          {/* Collection */}
          {movie.belongs_to_collection && (
            <>
              <h3>Collection</h3>
              <p>{movie.belongs_to_collection.name}</p>
            </>
          )}

          {/* Homepage */}
          {movie.homepage && (
            <p>
              <a href={movie.homepage} target="_blank" rel="noreferrer">
                Visit Official Website
              </a>
            </p>
          )}

          {/* Favourite Button */}
          <button
            className="fav-btn"
            onClick={() => {
              {
                const normalizedMovie = {
                  id: movie.id,
                  title: movie.title,
                  image: movie.poster_path
                    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
                    : "/no-image.jpg",
                  year: new Date(movie.release_date).getFullYear(),
                  rating: movie.vote_average.toFixed(1),
                };

                toggleFavourite(normalizedMovie);
              }
            }}
          >
            {favStatus ? "💔 Remove from Favourites" : "❤️ Add to Favourites"}
          </button>
        </div>
      </div>

      {/* Trailer Placeholder */}
      <div className="trailer-section">
        <h3>Trailer</h3>
        <p>Trailer loading feature coming soon...</p>
      </div>

      {/* Similar Movies Placeholder */}
      <div className="similar-section">
        <h3>Similar Movies</h3>
        <p>Similar movies feature coming soon...</p>
      </div>
    </div>
  );
}

export default MovieDetails;
