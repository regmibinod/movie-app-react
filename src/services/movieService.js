import tmdbApi from './tmdbApi'

// Get trending movies
export const getTrendingMovies = async (timeWindow = 'week') => {
  const response = await tmdbApi.get(`/trending/movie/${timeWindow}`)
  return response.data.results
}

// Get popular movies
export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/popular', {
    params: { page },
  })

  return response.data
}

// Get top-rated movies
export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/top_rated', {
    params: { page },
  })

  return response.data
}

// Get upcoming movies
export const getUpcomingMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/upcoming', {
    params: { page },
  })

  return response.data
}

// Get movies currently playing in cinemas
export const getNowPlayingMovies = async (page = 1) => {
  const response = await tmdbApi.get('/movie/now_playing', {
    params: { page },
  })

  return response.data
}

// Search movies
export const searchMovies = async (query, page = 1) => {
  const response = await tmdbApi.get('/search/movie', {
    params: {
      query,
      page,
      include_adult: false,
    },
  })

  return response.data
}

// Get movie details
export const getMovieDetails = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}`, {
    params: {
      append_to_response: 'videos,credits,similar,recommendations',
    },
  })

  return response.data
}