function MovieCard({ movie }) {
  return (
    <div>
      <h2>Movie #{movie.id}</h2>
      <h3>Title: {movie.title}</h3>
      <p>Year: {movie.year}</p>
    </div>
  );
}
export default MovieCard;
