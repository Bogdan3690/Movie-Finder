import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { fetchMovieReviews } from "../services/api";

export const Reviews = () => {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const getReviews = async () => {
      try {
        const data = await fetchMovieReviews(movieId);
        setReviews(data.results);
      } catch (error) {
        console.log(error);
      }
    };

    getReviews();
  }, [movieId]);

  return (
    <div>
      {reviews.length === 0 && <p>No reviews available.</p>}

      {reviews.map((review) => (
        <div key={review.id}>
          <h3>{review.author}</h3>

<p>{new Date(review.created_at).toLocaleString()}</p>

          <p>{review.content}</p>
        </div>
      ))}
    </div>
  );
};