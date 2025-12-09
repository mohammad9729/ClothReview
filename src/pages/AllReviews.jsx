import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { products, productReviews } from "../data/products";

export default function AllReviews() {
  const navigate = useNavigate();
  const [filterRating, setFilterRating] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const getAllReviews = () => {
    const allReviewsData = [];
    products.forEach((product) => {
      const storedReviews = localStorage.getItem(`reviews_${product.id}`);
      const reviews = storedReviews ? JSON.parse(storedReviews) : (productReviews[product.id] || []);
      reviews.forEach((review) => {
        allReviewsData.push({
          ...review,
          productId: product.id,
          productName: product.name,
          productImage: product.image,
        });
      });
    });
    return allReviewsData;
  };

  const allReviews = getAllReviews();

  const filteredReviews = filterRating === "all"
    ? allReviews
    : allReviews.filter((review) => review.rating === parseInt(filterRating));

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === "recent") return new Date(b.date) - new Date(a.date);
    if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
    if (sortBy === "rating-high") return b.rating - a.rating;
    if (sortBy === "rating-low") return a.rating - b.rating;
    return 0;
  });

  const totalReviews = allReviews.length;
  const averageRating = (allReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1);
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: allReviews.filter((r) => r.rating === rating).length,
    percentage: ((allReviews.filter((r) => r.rating === rating).length / totalReviews) * 100).toFixed(0),
  }));

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="pt-16 bg-gray-50 min-h-screen pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-16 animate-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-3 animate-fade-in-up">Customer Reviews</h1>
          <p className="text-xl text-white/90 animate-fade-in-up animate-stagger-1">Real feedback from real customers</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Stats & Filters */}
          <div className="lg:col-span-1">
            {/* Overall Rating */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 animate-fade-in-up">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Overall Rating</h3>
              <div className="text-center mb-4">
                <div className="text-6xl font-bold gradient-text mb-2">{averageRating}</div>
                <div className="text-yellow-500 text-3xl mb-2">{"⭐".repeat(Math.round(averageRating))}</div>
                <p className="text-gray-600 text-sm">Based on {totalReviews} reviews</p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-2">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center gap-2">
                    <span className="text-sm font-semibold w-8">{rating}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 animate-fade-in-up animate-stagger-1">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Filter by Rating</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setFilterRating("all")}
                  className={`w-full px-4 py-3 rounded-xl text-left font-semibold transition-all duration-300 ${filterRating === "all"
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                >
                  All Ratings
                </button>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setFilterRating(rating.toString())}
                    className={`w-full px-4 py-3 rounded-xl text-left font-semibold transition-all duration-300 ${filterRating === rating.toString()
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                  >
                    {"⭐".repeat(rating)} Only
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="bg-white rounded-2xl shadow-lg p-6 animate-fade-in-up animate-stagger-2">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none text-gray-800 font-semibold transition-all duration-300"
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
                <option value="rating-high">Highest Rating</option>
                <option value="rating-low">Lowest Rating</option>
              </select>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-3">
            <div className="mb-6 animate-fade-in-up">
              <p className="text-gray-600 text-lg">
                Showing <span className="font-bold text-indigo-600">{sortedReviews.length}</span> reviews
              </p>
            </div>

            {sortedReviews.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <p className="text-gray-500 text-xl">No reviews found with the selected filters</p>
              </div>
            ) : (
              <div className="space-y-6">
                {sortedReviews.map((review, index) => (
                  <div
                    key={`${review.productId}-${review.id}`}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="p-6">
                      {/* Product Info */}
                      <div
                        className="flex items-center gap-4 mb-4 cursor-pointer"
                        onClick={() => handleProductClick(review.productId)}
                      >
                        <div className="relative overflow-hidden rounded-xl flex-shrink-0">
                          <img
                            src={review.productImage}
                            alt={review.productName}
                            className="w-20 h-20 object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors text-lg">
                            {review.productName}
                          </h3>
                          <p className="text-sm text-gray-500">Click to view product</p>
                        </div>
                      </div>

                      {/* Review Content */}
                      <div className="border-t-2 border-gray-100 pt-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-bold text-gray-800 text-lg">{review.user}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-yellow-500 text-xl">
                                {"⭐".repeat(review.rating)}
                              </span>
                              <span className="text-gray-400">•</span>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                          </div>

                          <div className="bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 px-4 py-2 rounded-xl text-sm font-bold">
                            {review.rating}/5
                          </div>
                        </div>

                        <p className="text-gray-700 leading-relaxed text-lg">{review.comment}</p>

                        {/* Actions */}
                        <div className="flex gap-4 mt-4 text-sm">
                          <button className="text-gray-500 hover:text-indigo-600 transition-colors font-semibold">
                            👍 Helpful
                          </button>
                          <button className="text-gray-500 hover:text-indigo-600 transition-colors font-semibold">
                            💬 Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}