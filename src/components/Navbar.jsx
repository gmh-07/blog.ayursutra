// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import Marquee from 'react-fast-marquee';

function toCategorySlug(name) {
  if (name === 'All') return '/';
  return `/category/${name.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-')}`;
}

export default function Navbar({ categories, activeCategory, onCategoryChange }) {
  const navigate = useNavigate();

  const handleClick = (cat) => {
    onCategoryChange(cat);
    navigate(toCategorySlug(cat));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* TOP BAR – marquee */}
      <div className="bg-[#1E4B3C] text-[11px] md:text-xs text-emerald-50">
        <Marquee pauseOnHover speed={100} gradient={false} className="py-1.5">
          <span className="mx-6">Free scheduling dashboard for 3 months!</span>
          <span className="mx-6">Secure digital Ayurveda patient records.</span>
          <span className="mx-6">Automated Panchakarma follow‑up reminders.</span>
        </Marquee>
      </div>

      {/* MAIN NAVBAR WITH LOGOS + CATEGORY PILLS */}
      <div className="bg-white/95 backdrop-blur border-b border-emerald-100 shadow-sm">
        <div className="w-full px-3 sm:px-3 lg:px-3">
          <nav className="max-w-8xl mx-auto flex items-center justify-between py-3 gap-6">
            {/* LOGO STRIP (from your reference navbar) */}
            <Link
              to="/"
              onClick={() => onCategoryChange('All')}
              className="flex items-center text-gray-400 cursor-pointer shrink-0"
            >
              <img
                src="https://res.cloudinary.com/dlty7hjfx/image/upload/v1764684761/Gemini_Generated_Image_97y8ep97y8ep97y8_n6yxoh.png"
                alt="Ayur Logo 1"
                className="h-7 w-auto"
              />
              <span className="mx-3 text-gray-300">|</span>
              <img
                src="https://res.cloudinary.com/dlty7hjfx/image/upload/v1764684757/All_India_Institute_of_Ayurveda_daadpq.jpg"
                alt="Ayur Logo 2"
                className="h-7 w-auto"
              />
              <span className="mx-3 text-gray-300">|</span>
              <img
                src="https://res.cloudinary.com/dlty7hjfx/image/upload/v1764684757/ministry-of-ayush-logo_nkde9k.png"
                alt="Ayush Ministry Logo"
                className="h-7 w-auto"
              />
            </Link>

            {/* CATEGORY PILLS */}
            <nav className="flex-1 flex justify-end">
              <div className="flex gap-2 text-xs sm:text-sm overflow-x-auto md:overflow-visible no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleClick(cat)}
                    className={`px-3 py-1 rounded-full border transition whitespace-nowrap
                      ${
                        activeCategory === cat
                          ? 'bg-[#1E4B3C] text-white border-[#1E4B3C]'
                          : 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:bg-emerald-100'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </nav>
          </nav>
        </div>
      </div>
    </header>
  );
}
