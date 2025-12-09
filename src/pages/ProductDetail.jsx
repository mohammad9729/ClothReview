import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { products, productReviews } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  
  // Check if user is logged in
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  
  // Load reviews from localStorage or use default reviews
  const getStoredReviews = () => {
    const stored = localStorage.getItem(`reviews_${id}`);
    if (stored) {
      return JSON.parse(stored);
    }
    return productReviews[id] || [];
  };

  const [reviews, setReviews] = useState(getStoredReviews());
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    user: "",
    rating: 5,
    comment: "",
    photos: []
  });
  const [photoPreview, setPhotoPreview] = useState([]);

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(`reviews_${id}`, JSON.stringify(reviews));
  }, [reviews, id]);

  if (!product) {
    return <div className="pt-24 text-center">Product not found</div>;
  }

  // Handle photo upload
  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length + photoPreview.length > 5) {
      alert("You can upload maximum 5 photos");
      return;
    }

    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(prev => [...prev, reader.result]);
        setNewReview(prev => ({
          ...prev,
          photos: [...prev.photos, reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  // Remove photo
  const removePhoto = (index) => {
    setPhotoPreview(prev => prev.filter((_, i) => i !== index));
    setNewReview(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    const review = {
      id: Date.now(),
      user: currentUser ? currentUser.name : newReview.user,
      rating: parseInt(newReview.rating),
      comment: newReview.comment,
      photos: newReview.photos || [],
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([review, ...reviews]);
    setNewReview({ user: "", rating: 5, comment: "", photos: [] });
    setPhotoPreview([]);
    setShowForm(false);
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : product.rating;

  return (
    <div className="pt-24 bg-gray-50 min-h-screen pb-12">
      <div className="max-w-6xl mx-auto p-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate("/")}
          className="mb-6 bg-black text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition flex items-center gap-2 font-semibold border border-gray-200"
        >
          ← Back to Products
        </button>

        {/* Product Info */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-xl"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
              <p className="text-2xl text-indigo-600 font-semibold mb-4">{product.price}</p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl text-yellow-500">⭐ {averageRating}</span>
                <span className="text-gray-600">({reviews.length} reviews)</span>
              </div>
              <p className="text-gray-600 mb-6">{product.description}</p>
              
              {/* Write Review Button - Only show if logged in */}
              {currentUser ? (
                <button 
                  onClick={() => setShowForm(!showForm)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold"
                >
                  {showForm ? "Cancel" : "Write a Review"}
                </button>
              ) : (
                <Link 
                  to="/login"
                  className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold inline-block"
                >
                  Login to Write a Review
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Review Form */}
        {showForm && currentUser && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Share Your Experience</h2>
            <form onSubmit={handleSubmitReview}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Your Name</label>
                <input
                  type="text"
                  disabled
                  value={currentUser.name}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-800"
                />
                <p className="text-sm text-gray-500 mt-1">Logged in as {currentUser.name}</p>
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Rating</label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({...newReview, rating: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-gray-800"
                >
                  <option value="5">⭐⭐⭐⭐⭐ (5 stars)</option>
                  <option value="4">⭐⭐⭐⭐ (4 stars)</option>
                  <option value="3">⭐⭐⭐ (3 stars)</option>
                  <option value="2">⭐⭐ (2 stars)</option>
                  <option value="1">⭐ (1 star)</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Your Review</label>
                <textarea
                  required
                  value={newReview.comment}
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none h-32 text-gray-800"
                  placeholder="Share your thoughts about this product..."
                />
              </div>

              {/* Photo Upload Section */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Add Photos (Optional - Max 5)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-500 transition">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoChange}
                    className="hidden"
                    id="photo-upload"
                    disabled={photoPreview.length >= 5}
                  />
                  <label 
                    htmlFor="photo-upload" 
                    className={`cursor-pointer ${photoPreview.length >= 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="text-gray-600">
                      <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <p className="mt-2 text-sm">
                        {photoPreview.length >= 5 
                          ? "Maximum 5 photos reached" 
                          : "Click to upload photos or drag and drop"}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </label>
                </div>

                {/* Photo Preview */}
                {photoPreview.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {photoPreview.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={photo}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold"
              >
                Submit Review
              </button>
            </form>
          </div>
        )}

        {/* Reviews List */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          
          {reviews.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800">{review.user}</h3>
                      <p className="text-yellow-500">{"⭐".repeat(review.rating)}</p>
                    </div>
                    <span className="text-gray-500 text-sm">{review.date}</span>
                  </div>
                  <p className="text-gray-700 mb-3">{review.comment}</p>
                  
                  {/* Display Review Photos */}
                  {review.photos && review.photos.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                      {review.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Review photo ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-90 transition"
                          onClick={() => window.open(photo, '_blank')}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}