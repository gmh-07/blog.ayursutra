// src/App.jsx
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { blogsData } from './data/blogsData';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import Footer from './components/Footer';
import TopMarquee from './components/TopMarquee'; // new

function App() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Kerala Ayurveda',
    'Panchakarma',
    'Diet & Lifestyle',
    'Herbs & Remedies',
    'Beauty & Skincare',
    'Yoga & Meditation',
    'Healthy Living'
  ];

  return (
    <Router>
      <div className="min-h-screen bg-[#f8f4ec] text-slate-900 flex flex-col">
        <Navbar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Sanskrit marquee using react-fast-marquee */}
        <TopMarquee />

        {/* main content */}
        <main className="flex-1 w-full">
          <div className="w-full px-3 sm:px-4 lg:px-8 py-6">
            <div className="w-full max-w-7xl mx-auto">
              <Routes>
                <Route
                  path="/"
                  element={
                    <HomePage
                      blogs={blogsData}
                      activeCategory={activeCategory}
                    />
                  }
                />
                <Route
                  path="/category/:categorySlug"
                  element={<CategoryPage blogs={blogsData} />}
                />
                <Route
                  path="/blogs/:slug"
                  element={<BlogDetailsPage blogs={blogsData} />}
                />
              </Routes>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
