import MovieCard from "../movieCard";

function MoviesDisplay({ moviesData }) {
  return (
    <div>
      {moviesData.map((movie) => {
        return <MovieCard key={movie.id} movie={movie} />;
      })}
    </div>
  );
}
export default MoviesDisplay;
