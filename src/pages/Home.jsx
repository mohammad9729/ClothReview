import React from "react";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function Home() {
  const navigate = useNavigate();

  const handleReadReviews = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="pt-16 bg-gray-50 min-h-screen">
      {/* Animated Hero Section */}
      <section className="relative bg-gradient-animated min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300/20 rounded-full mix-blend-overlay filter blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-pink-300/20 rounded-full mix-blend-overlay filter blur-3xl animate-blob" style={{ animationDelay: '4s' }}></div>

        <div className="relative z-10 text-center px-6 py-20 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-shadow-lg animate-fade-in-up">
            Latest Clothing Reviews
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in-up animate-stagger-1">
            Discover authentic reviews from real customers about the latest fashion trends
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-fade-in-up animate-stagger-2">
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold text-lg hover:bg-white/90 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Browse Products
            </button>
            <button
              onClick={() => navigate('/reviews')}
              className="px-8 py-4 glass-strong text-white rounded-xl font-bold text-lg hover:bg-white/30 transition-all duration-300 shadow-xl transform hover:scale-105"
            >
              Read Reviews
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Authentic Reviews</h3>
            <p className="text-gray-600">Real feedback from verified customers to help you make informed decisions</p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up animate-stagger-1">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Latest Trends</h3>
            <p className="text-gray-600">Stay updated with the newest fashion trends and popular styles</p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up animate-stagger-2">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Community Driven</h3>
            <p className="text-gray-600">Join our growing community of fashion enthusiasts sharing their experiences</p>
          </div>
        </div>

        {/* Products Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 gradient-text">Featured Products</h2>
          <p className="text-gray-600 text-lg">See what customers are loving this season</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fade-in-up hover:-translate-y-3"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>

                {/* Product Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg z-20">
                  <span className="text-yellow-500 font-semibold flex items-center gap-1">
                    ⭐ {product.rating}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {product.price}
                  </p>
                  <p className="text-sm text-gray-500">
                    {product.reviews} reviews
                  </p>
                </div>

                <button
                  onClick={() => handleReadReviews(product.id)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-md hover:shadow-xl transform hover:scale-105"
                >
                  Read Reviews
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-16 my-16 animate-gradient">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div className="animate-fade-in-up">
              <div className="text-5xl font-bold mb-2">1000+</div>
              <p className="text-indigo-100 text-lg">Happy Customers</p>
            </div>
            <div className="animate-fade-in-up animate-stagger-1">
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-indigo-100 text-lg">Products Reviewed</p>
            </div>
            <div className="animate-fade-in-up animate-stagger-2">
              <div className="text-5xl font-bold mb-2">4.8⭐</div>
              <p className="text-indigo-100 text-lg">Average Rating</p>
            </div>
            <div className="animate-fade-in-up animate-stagger-3">
              <div className="text-5xl font-bold mb-2">24/7</div>
              <p className="text-indigo-100 text-lg">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="bg-white rounded-3xl p-12 shadow-2xl animate-scale-in">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Join Our Fashion Community
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Share your style experiences and help others make better fashion choices
          </p>
          <button
            onClick={() => navigate('/register')}
            className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}