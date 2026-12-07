import MovieCard from "./MovieCard";

function MovieList({ movies }) {
    return (
        <div className="movie-list">
            {movies.length === 0 ? (
                <p className="empty-message">
                    No movies found.
                </p>
            ) : (
                movies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                    />
                ))
            )}
        </div>
    );
}

export default MovieList;