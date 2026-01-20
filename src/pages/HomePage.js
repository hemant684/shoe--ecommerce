import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/Product/ProductCard';
import shoesData from '../data/shoes.json';

const HomePage = () => {
  // Get featured shoes (first 8 shoes)
  const featuredShoes = shoesData.slice(0, 8);


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white py-24 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-white/10 rounded-full animate-float-delayed"></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-white/10 rounded-full animate-float-delayed"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-yellow-300 bg-clip-text text-transparent animate-pulse">
              Step Into Style
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90 leading-relaxed">
              Discover the perfect pair of shoes for every occasion. From sports to casual,
              find your ideal footwear at unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/products"
                className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-300/50 animate-bounce-slow btn-hover"
              >
                🛍️ Shop Now
              </Link>
              <Link
                to="/products"
                className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Floating shoe icons */}
          <div className="absolute bottom-10 left-10 animate-bounce">
            <span className="text-6xl">👟</span>
          </div>
          <div className="absolute bottom-10 right-10 animate-bounce" style={{animationDelay: '1s'}}>
            <span className="text-6xl">🥾</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fadeInUp">
              Shop by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find your perfect style from our curated collections
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Men', emoji: '👨', color: 'from-blue-500 to-blue-600', delay: 0 },
              { name: 'Women', emoji: '👩', color: 'from-pink-500 to-pink-600', delay: 0.1 },
              { name: 'Sports', emoji: '⚽', color: 'from-green-500 to-green-600', delay: 0.2 },
              { name: 'Casual', emoji: '👟', color: 'from-purple-500 to-purple-600', delay: 0.3 }
            ].map((category, index) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name}`}
                className={`bg-gradient-to-br ${category.color} hover:scale-105 p-8 rounded-2xl text-center transition-all duration-300 transform hover:shadow-2xl group animate-fadeInUp hover-lift`}
                style={{animationDelay: `${category.delay}s`}}
              >
                <div className="text-6xl mb-4 group-hover:animate-bounce transition-transform">
                  {category.emoji}
                </div>
                <h3 className="font-bold text-white text-xl group-hover:text-yellow-300 transition-colors">
                  {category.name}
                </h3>
                <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white/80 text-sm">Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Shoes Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fadeInUp">
                Featured Shoes
              </h2>
              <p className="text-xl text-gray-600 max-w-md">
                Handpicked selections from our premium collection
              </p>
            </div>
            <Link
              to="/products"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-300/50 animate-pulse-slow"
            >
              View All Products ✨
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredShoes.map((shoe, index) => (
              <div
                key={shoe.id}
                className="animate-fadeInUp transform hover:scale-105 transition-all duration-300"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <ProductCard product={shoe} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '1000+', label: 'Happy Customers', icon: '😊' },
              { number: '500+', label: 'Shoe Styles', icon: '👟' },
              { number: '50+', label: 'Brands', icon: '🏷️' },
              { number: '24/7', label: 'Support', icon: '💬' }
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="animate-fadeInUp hover-lift p-6 rounded-xl bg-white/5 backdrop-blur-sm"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-2 animate-countUp">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Find Your Perfect Pair?
            </h2>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
              Join thousands of satisfied customers who trust us for their footwear needs.
              Start your journey to style today!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/products"
                className="bg-white text-purple-600 px-12 py-4 rounded-full font-bold text-xl hover:bg-yellow-300 hover:text-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-300/50 btn-hover"
              >
                🛒 Start Shopping Now
              </Link>
              <Link
                to="/cart"
                className="border-2 border-white text-white px-12 py-4 rounded-full font-bold text-xl hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
