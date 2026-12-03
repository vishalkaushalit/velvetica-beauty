import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import ReviewRatingAndCount from "./ReviewRatingAndCount";
import faceWash from "../assets/images/products/face-wash-transparent.webp";
import faceSerum from "../assets/images/products/face-serum-transparent.webp";
import moisturizer from "../assets/images/products/moisturizer-transparent.webp";
import lipstick from "../assets/images/products/lipstick-transparent.webp";

const BestSellers = () => {
  // Titles of the products the user has hearted.
  const [liked, setLiked] = useState<string[]>([]);

  // Click once = add to the list (filled heart). Click again = remove it (outline heart).
  const toggleLike = (title: string) => {
    setLiked((current) =>
      current.includes(title) ? current.filter((t) => t !== title) : [...current, title]
    );
  };

  const bestSellers = [
    {
      id: 1,
      title: "Oil Control Face Wash \n with Salicylic Acid",
      price: "₹499",
      rating: 4.5,
      reviewCount: 125,
      image: faceWash,
    },
    {
      id: 2,
      title: "10% Niacinamide \n Face Serum",
      price: "₹799",
      rating: 4,
      reviewCount: 98,
      image: faceSerum,
    },
    {
      id: 3,
      title: "Hydra Intense \n Gel Moisturizer",
      price: "₹649",
      rating: 4,
      reviewCount: 76,
      image: moisturizer,
    },
    {
      id: 4,
      title: "Velvet Matte \n Lipstick",
      price: "₹349",
      rating: 4.5,
      reviewCount: 210,
      image: lipstick,
    },
  ];

  return (
    <div className="bestSellers">
      <div className="container mx-auto px-4">
        <div className="titleBox relative">
          <h2 className="section-heading relative text-center mb-5 text-2xl font-medium font-heading uppercase">
            Best Sellers
          </h2>
          <Link to="#" className="absolute bottom-0 right-0 text-xs sm:text-base uppercase font-semibold text-dark-pink hover:text-medium-pink transition-colors duration-300 ease-in-out">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map(({ id, title, price, rating, reviewCount, image }) => (
            <div key={id} className="bestSellerCard min-w-0 bg-white border border-gray-200 px-2 py-4 lg:p-4 rounded-lg shadow-md flex flex-col gap-1 items-center text-center">
              {/* "relative" box so the heart can be placed in its top-right corner */}
              <div className="relative w-full">
                <div className="absolute left-1/2 top-[87%] h-3 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-black/20 blur-md" />
                <img src={image} alt={title} className="relative w-full h-auto" />
                <button
                  type="button"
                  aria-label={liked.includes(title) ? "Remove from wishlist" : "Add to wishlist"}
                  onClick={() => toggleLike(title)}
                  className="absolute top-1 right-1 lg:top-2 lg:right-2 rounded-full bg-white/80 p-1 md:p-2 text-dark-pink shadow-sm transition hover:bg-white hover:cursor-pointer"
                >
                  {liked.includes(title) ? <FaHeart size={18} /> : <FaRegHeart size={18} />}
                </button>
              </div>
              <h3 title={title} className="text-sm sm:text-base font-semibold leading-[1.3] whitespace-pre-line line-clamp-2 mt-2">{title}</h3>
              <p className="text-base sm:text-lg font-bold text-dark-pink leading-[1.3]">{price}</p>
              <div className="mb-3">
                <ReviewRatingAndCount rating={rating} count={reviewCount} />
              </div>
              <Link to="#" className="mt-auto w-full md:w-auto inline-block bg-dark-pink text-white sm:px-6 lg:px-8 py-2 text-xs md:text-xs lg:text-base rounded hover:bg-medium-pink transition-colors duration-300 ease-in-out uppercase font-text font-semibold">
                Add to Cart
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestSellers;