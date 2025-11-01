import { Link } from 'react-router-dom'
import { BookOpen, Users, Award, MessageCircle, Search, Star, ArrowRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { categories, testimonials } from '../data/demoData'

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-primary" />
              <span className="ml-2 text-xl font-bold text-gray-900">E-Learning System</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-primary transition">Features</a>
              <a href="#categories" className="text-gray-700 hover:text-primary transition">Categories</a>
              <a href="#testimonials" className="text-gray-700 hover:text-primary transition">Testimonials</a>
            </div>
            <div className="hidden md:flex space-x-4">
              <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-primary transition">
                Login
              </Link>
              <Link to="/register" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition">
                Register
              </Link>
            </div>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              <a href="#features" className="block py-2 text-gray-700">Features</a>
              <a href="#categories" className="block py-2 text-gray-700">Categories</a>
              <a href="#testimonials" className="block py-2 text-gray-700">Testimonials</a>
              <Link to="/login" className="block py-2 text-gray-700">Login</Link>
              <Link to="/register" className="block py-2 bg-primary text-white rounded-lg text-center">Register</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            E-Learning System
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-8">
            Learn Anytime, Anywhere
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Discover thousands of courses, learn from expert instructors, and advance your career with our comprehensive learning platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105 shadow-lg"
            >
              Get Started
            </Link>
            <Link
              to="/courses"
              className="px-8 py-4 bg-white text-primary rounded-lg font-semibold border-2 border-primary hover:bg-blue-50 transition transform hover:scale-105"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105">
              <BookOpen className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Interactive Learning</h3>
              <p className="text-gray-600">
                Engage with interactive content, videos, quizzes, and hands-on projects to enhance your learning experience.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105">
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Expert Instructors</h3>
              <p className="text-gray-600">
                Learn from industry experts and experienced professionals who are passionate about teaching.
              </p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-105">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Certificates</h3>
              <p className="text-gray-600">
                Earn recognized certificates upon course completion to showcase your skills and achievements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Explore Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105 cursor-pointer text-center"
              >
                <div className="text-3xl font-bold text-primary mb-2">{category.count}</div>
                <div className="text-gray-700 font-medium">{category.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">What Our Students Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Section (Optional) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">AI-Powered Learning</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Experience the future of education with our AI features designed to enhance your learning journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <MessageCircle className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Chatbot Tutor</h3>
              <p className="text-gray-600">Get instant answers and personalized learning assistance</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <Search className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Quiz Generator</h3>
              <p className="text-gray-600">Generate customized quizzes based on your learning progress</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <Award className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Smart Recommendations</h3>
              <p className="text-gray-600">Discover courses tailored to your interests and goals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <BookOpen className="h-8 w-8 text-secondary" />
                <span className="ml-2 text-xl font-bold">E-Learning System</span>
              </div>
              <p className="text-gray-400">
                Your gateway to knowledge and professional growth.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#categories" className="hover:text-white transition">Categories</a></li>
                <li><Link to="/courses" className="hover:text-white transition">Courses</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 E-Learning System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage



