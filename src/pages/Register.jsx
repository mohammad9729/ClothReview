import React, { useState } from 'react';
import { Hotel, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = () => {
    // Validation
    if (!formData.name.trim()) {
      alert('Please enter your name!');
      return;
    }

    if (!formData.email.trim()) {
      alert('Please enter your email!');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address!');
      return;
    }

    if (!formData.phone.trim()) {
      alert('Please enter your phone number!');
      return;
    }

    if (!formData.password) {
      alert('Please enter a password!');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }

    if (!formData.confirmPassword) {
      alert('Please confirm your password!');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    if (users.find(u => u.email === formData.email)) {
      alert('Email already registered! Please login instead.');
      return;
    }

    // Create new user object
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password
    };

    // Add user to array and save to localStorage
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Auto login after registration
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    console.log('Registration successful:', newUser);
    alert('Account created successfully!');

    // Navigate to home page after successful registration
    navigate('/');

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
        .fade-in-up-1 { animation: fadeInUp 0.6s ease-out; }
        .fade-in-up-2 { animation: fadeInUp 0.6s ease-out 0.2s both; }
        .fade-in-up-3 { animation: fadeInUp 0.6s ease-out 0.3s both; }
        .fade-in-up-4 { animation: fadeInUp 0.6s ease-out 0.4s both; }
        .fade-in-up-5 { animation: fadeInUp 0.6s ease-out 0.5s both; }
        .fade-in-up-6 { animation: fadeInUp 0.6s ease-out 0.6s both; }
        .fade-in-up-7 { animation: fadeInUp 0.6s ease-out 0.7s both; }
        .fade-in-up-8 { animation: fadeInUp 0.6s ease-out 0.8s both; }
        .fade-in-up-9 { animation: fadeInUp 0.6s ease-out 0.9s both; }
        .fade-in-up-10 { animation: fadeInUp 0.6s ease-out 1s both; }
        .fade-in-up-11 { animation: fadeInUp 0.6s ease-out 1.1s both; }
        .scale-in { animation: scaleIn 0.5s ease-out 0.2s both; }
        .fade-in-slow { animation: fadeIn 0.8s ease-out 1.2s both; }
      `}} />

      {/* Animated background circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/40 fade-in-up-1">
          <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
            <div className="flex justify-center mb-4 scale-in">
              <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm hover:scale-110 transition-transform duration-300">
                <Hotel className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2 fade-in-up-3">
              Join Us Today
            </h1>
            <p className="text-white/90 text-sm fade-in-up-4">
              Create your ClothReview account
            </p>
          </div>

          <div className="p-8">
            <div className="space-y-5">
              <div className="fade-in-up-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all hover:border-indigo-300"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div className="fade-in-up-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all hover:border-indigo-300"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="fade-in-up-7">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative group">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all hover:border-indigo-300"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="fade-in-up-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all hover:border-indigo-300"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="fade-in-up-9">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all hover:border-indigo-300"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center group relative overflow-hidden fade-in-up-10"
              >
                <span className="relative z-10">Create Account</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
            </div>

            <div className="mt-6 text-center text-sm text-gray-600 fade-in-up-11">
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors hover:underline"
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 text-gray-600 text-sm fade-in-slow">
          <p>© 2025 ClothReview. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Register;