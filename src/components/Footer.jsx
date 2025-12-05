// src/components/Footer.jsx
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-emerald-100 bg-emerald-900 text-emerald-50">
      <div className="w-full px-3 sm:px-4 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-4 text-sm">
          {/* Brand + intro */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-lg font-semibold tracking-wide">
              Ayur Blog Studio
            </h2>
            <p className="text-emerald-100/80 leading-relaxed">
              Simple, practical insights on Ayurveda, Panchakarma and
              wellness—curated with a blend of classical ज्ञान and modern
              living.
            </p>
            <p className="text-xs text-emerald-100/60">
              Educational content only. कृपया किसी भी उपचार से पहले अपने
              वैद्य / डॉक्टर से परामर्श करें।
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-100">
              Quick Links
            </h3>
            <ul className="space-y-1">
              <li>
                <Link to="/" className="hover:text-emerald-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/category/kerala-ayurveda" className="hover:text-emerald-200">
                  Kerala Ayurveda
                </Link>
              </li>
              <li>
                <Link to="/category/panchakarma" className="hover:text-emerald-200">
                  Panchakarma
                </Link>
              </li>
              <li>
                <Link to="/category/diet-lifestyle" className="hover:text-emerald-200">
                  Diet &amp; Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / social */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-100">
              Connect
            </h3>
            <ul className="space-y-1">
              <li>
                <a href="mailto:care@ayurblogstudio.com" className="hover:text-emerald-200">
                  care@ayurblogstudio.com
                </a>
              </li>
              <li className="text-emerald-100/80">Nagpur, India</li>
            </ul>
            <div className="flex gap-3 pt-2 text-xl">
              <a href="#" aria-label="Instagram" className="hover:text-emerald-200">
                ﹡
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-emerald-200">
                ◎
              </a>
              <a href="#" aria-label="X" className="hover:text-emerald-200">
                ✕
              </a>
            </div>
          </div>
        </div>

        {/* bottom strip */}
        <div className="max-w-6xl mx-auto mt-8 pt-4 border-t border-emerald-700 text-xs flex flex-col sm:flex-row items-center justify-between gap-2 text-emerald-100/70">
          <p>
            © {new Date().getFullYear()} Ayur Blog Studio. All rights reserved.
          </p>
          <p>
            Crafted with प्रेम for Ayurveda • <span className="italic">सर्वे भवन्तु सुखिनः</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
