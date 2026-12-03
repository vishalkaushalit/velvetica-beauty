import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

const ReviewRatingAndCount = ({ rating, count }: { rating: number; count: number }) => (
  <div className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5, ${count} reviews`}>
    <div className="flex gap-0.5 text-sm text-amber-400">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star) return <FaStar key={star} />;              // full star
        if (rating >= star - 0.5) return <FaStarHalfAlt key={star} />; // half star
        return <FaRegStar key={star} />;                               // empty star
      })}
    </div>
    <span className="text-sm text-gray-500">({count})</span>
  </div>
);

export default ReviewRatingAndCount;