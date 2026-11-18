import React, { useState } from "react";

function App() {
  const [movies, setMovies] = useState([]);
  const [movieName, setMovieName] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(1);

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');

  function addMovie() {
    if (movieName.trim() === '') return;

    const movie = {
      id: Date.now(),
      name: movieName,
      review: review,
      rating: Number(rating)
    };

    setMovies([...movies, movie]);
    setMovieName('');
    setReview('');
    setRating(1);
  }

  function removeMovie(id) {
    setMovies(movies.filter(movie => movie.id !== id));
  }

  function addComment() {
    if (commentText.trim() === '') return;
    setComments([...comments, { id: Date.now(), text: commentText, likes: 0 }]);
    setCommentText('');
  }

  function likeComment(id) {
    setComments(comments.map(comment =>
      comment.id === id ? { ...comment, likes: comment.likes + 1 } : comment
    ));
  }

  return (
    <div className="container">
      <h1>Movies Watch List</h1>

      <input
        placeholder="Movie name"
        value={movieName}
        onChange={e => setMovieName(e.target.value)}
      />

      <input
        placeholder="Your review"
        value={review}
        onChange={e => setReview(e.target.value)}
      />

      <select value={rating} onChange={e => setRating(e.target.value)}>
        <option value="1">1 Star</option>
        <option value="2">2 Stars</option>
        <option value="3">3 Stars</option>
        <option value="4">4 Stars</option>
        <option value="5">5 Stars</option>
      </select>

      <button onClick={addMovie}>Add Movie</button>

      <h2>My Movies ({movies.length})</h2>
      {movies.map(movie => (
        <div className="item" key={movie.id}>
          <h3>{movie.name}</h3>
          <p>Review: {movie.review}</p>
          <p>{'⭐'.repeat(movie.rating)}</p>
          <button onClick={() => removeMovie(movie.id)}>Remove</button>
        </div>
      ))}

      <hr />
      <h1>Comments ({comments.length})</h1>
      <input
        placeholder="Write a comment..."
        value={commentText}
        onChange={e => setCommentText(e.target.value)}
      />
      <button onClick={addComment}>Post</button>

      {comments.map(comment => (
        <div className="item" key={comment.id}>
          <p>{comment.text}</p>
          <button onClick={() => likeComment(comment.id)}>❤️ {comment.likes}</button>
        </div>
      ))}
    </div>
  );
}

export default App;
