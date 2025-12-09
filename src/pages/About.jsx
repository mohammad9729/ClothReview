import React from "react";

export default function About() {
  return (
    <div className="pt-16 bg-gray-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-20 animate-gradient">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl shadow-2xl mb-6 animate-scale-in">
            <span className="text-white font-bold text-4xl">CR</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in-up">About ClothReview</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto animate-fade-in-up animate-stagger-1">
            Your trusted destination for honest and detailed clothing reviews
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Description */}
        <p className="text-lg text-gray-700 leading-relaxed mb-12 text-center max-w-3xl mx-auto animate-fade-in-up">
          Welcome to <span className="font-semibold gradient-text">ClothReview</span>, your trusted destination for
          honest and detailed clothing reviews. We're passionate about helping fashion lovers discover the best
          outfits, from trendy streetwear to premium brands — all reviewed by real users.
        </p>

        {/* Mission Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 hover:shadow-2xl transition-all duration-300 animate-fade-in-up animate-stagger-1">
          <h2 className="text-3xl font-bold gradient-text mb-4">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Our mission is to make online clothing shopping smarter and more reliable. By collecting genuine
            feedback, ratings, and images from real customers, we ensure that you make confident purchase decisions
            without any surprises.
          </p>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group animate-fade-in-up animate-stagger-2">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">✨</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">Transparency</h3>
            <p className="text-gray-600 leading-relaxed">
              Every review is authentic and verified — giving you the real story behind every outfit.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group animate-fade-in-up animate-stagger-3">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">👥</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">Community</h3>
            <p className="text-gray-600 leading-relaxed">
              We bring together a growing community of fashion enthusiasts who share honest feedback and style tips.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group animate-fade-in-up animate-stagger-4">
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">⭐</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              We focus on quality over quantity — only featuring trusted brands and genuine user experiences.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl p-10 text-white mb-12 animate-gradient">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Impact</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="animate-fade-in-up">
              <div className="text-6xl font-bold mb-2">152+</div>
              <p className="text-white/90 text-lg">Total Reviews</p>
            </div>
            <div className="animate-fade-in-up animate-stagger-1">
              <div className="text-6xl font-bold mb-2">1000+</div>
              <p className="text-white/90 text-lg">Happy Customers</p>
            </div>
            <div className="animate-fade-in-up animate-stagger-2">
              <div className="text-6xl font-bold mb-2">4.6★</div>
              <p className="text-white/90 text-lg">Average Rating</p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl shadow-xl p-10 animate-fade-in-up">
          <h2 className="text-3xl font-bold gradient-text mb-6">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-6 text-lg">
            ClothReview was born out of a simple frustration: buying clothes online without knowing if they'd really
            look good or fit well. We wanted to create a platform where real customers could share their honest
            experiences, helping others make better purchasing decisions.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Today, we're proud to be a trusted community where fashion enthusiasts come together to share their
            opinions, discover new styles, and help each other look their best. Whether you're shopping for casual
            wear or premium fashion, ClothReview has you covered with authentic reviews from real people.
          </p>
        </div>
      </div>
    </div>
  );
}