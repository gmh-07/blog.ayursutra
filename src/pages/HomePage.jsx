// src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import Marquee from 'react-fast-marquee';
import BannerSeparator from '../components/BannerSeparator';

const categoryQuotes = {
  'Kerala Ayurveda':
    'औषधं जननी भूमिः — Mother Earth herself is the great medicine.',
  Panchakarma:
    'दोषधातुमलानां सम्यक् शोधनं पंचकर्म ।',
  'Diet & Lifestyle':
    'युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु ।',
  'Herbs & Remedies':
    'वनस्पतयः सर्वभूतानां हिताय उत्पन्नाः ।',
  'Beauty & Skincare':
    'शरीरमाद्यं खलु धर्मसाधनम् ।',
  'Yoga & Meditation':
    'योगः कर्मसु कौशलम् ।',
  'Healthy Living':
    'आयुः कामयमानेन धर्मार्थसुखसाधनम् ।'
};

// 1) Big horizontal card (first blog in each section)
function renderFeaturedRow(blog) {
  if (!blog) return null;
  return (
    <Link to={`/blogs/${blog.slug}`} className="block group">
      <article
        className="w-full bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-md hover:-translate-y-[1px] transition border border-emerald-50"
        style={{ borderTopWidth: '4px', borderTopColor: blog.accentColor }}
      >
        <div className="md:w-1/2">
          <img
            src={blog.heroImage}
            alt={blog.title}
            className="h-60 md:h-64 w-full object-cover"
          />
        </div>

        <div className="md:w-1/2 px-5 py-5 flex flex-col gap-2">
          <p className="text-xs uppercase tracking-wide text-emerald-700">
            {blog.category} •{' '}
            {blog.language === 'hi'
              ? 'हिन्दी'
              : blog.language === 'mixed'
              ? 'हिन्दी + English'
              : 'English'}
          </p>
          <h3 className="text-xl md:text-2xl font-semibold text-emerald-950 leading-snug line-clamp-3 group-hover:text-emerald-800">
            {blog.title}
          </h3>
          <p className="text-xs text-slate-500 flex items-center gap-2">
            <span>{new Date(blog.publishedDate).toLocaleDateString()}</span>
            <span>•</span>
            <span>{blog.readTimeMinutes} min read</span>
          </p>
          <p className="text-sm text-slate-700 line-clamp-3">
            {blog.excerpt}
          </p>
        </div>
      </article>
    </Link>
  );
}

// 2) Two-column row (remaining blogs)
function renderSecondaryRow(blogs) {
  if (!blogs || blogs.length === 0) return null;
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
      {blogs.map((b) => (
        <BlogCard key={b.id} blog={b} />
      ))}
    </div>
  );
}

export default function HomePage({ blogs, activeCategory }) {
  const visible =
    activeCategory === 'All'
      ? blogs
      : blogs.filter((b) => b.category === activeCategory);

  const categoriesOrder = [
    'Kerala Ayurveda',
    'Panchakarma',
    'Diet & Lifestyle',
    'Herbs & Remedies',
    'Beauty & Skincare',
    'Yoga & Meditation',
    'Healthy Living'
  ];

  const grouped = categoriesOrder.map((cat) => ({
    category: cat,
    items: visible.filter((b) => b.category === cat)
  }));

  // per-category banner config (by index in grouped)
  const bannerConfigs = [
    {
      imageSrc:
        'https://keralaayurveda.com/cdn/shop/files/Healthy-Hair-Kit-For-men.webp?v=1732797730&width=1000',
      title: 'Healthy Hair Kit For Men',
      subtitle:
        'Strengthen roots, calm scalp and support hair health with dosha-wise oils and herbs.'
    },
    {
      imageSrc:
        'https://keralaayurveda.com/cdn/shop/files/COLLECTION_Banner.png?v=1763959539&width=1800',
      title: 'Digestion & Detox Support',
      subtitle:
        'Gentle Agni-supporting formulations to reduce heaviness and support daily clarity.'
    },
    {
      imageSrc:
        'https://keralaayurveda.com/cdn/shop/files/Skincare-Ritual-Set.webp?v=1732797658&width=1000',
      title: 'Skin Glow Ritual',
      subtitle:
        'Nourishing oils and lepas inspired by classical texts for calm, clear, luminous skin.'
    },
    {
      imageSrc:
        'https://keralaayurveda.com/cdn/shop/files/Desktop_banner_1_c16f357e-ad25-4962-bcfc-a9f08b64659b.png?v=1763115390&width=1000',
      title: 'Sleep & Relaxation Kit',
      subtitle:
        'Create a restorative रात्रीचर्या with soothing herbs and simple night-time rituals.'
    }
  ];

  return (
    <div className="space-y-10 mt-12">
      {/* Top hero quote banner */}
      <section className="rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-700 text-emerald-50 px-6 py-8 sm:px-8 sm:py-10 shadow-md">
        <div className="flex flex-col gap-3 sm:gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
            आयुर्वेद ज्ञान • Ayurveda Wisdom
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug">
            स्वस्थस्य स्वास्थ्यम् रक्षणम्, आतुरस्य विकार प्रशमनम् ।
          </h1>
          <p className="text-sm sm:text-base text-emerald-100 max-w-3xl">
            The purpose of Ayurveda is to preserve the health of the healthy and
            to gently relieve the imbalance of the sick. These blogs are meant
            as grounded, practical companions to that vision in your daily life.
          </p>
        </div>
      </section>

      {/* Slim middle strip using react-fast-marquee */}
      <section className="rounded-2xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-emerald-900">
          <span className="font-semibold tracking-wide uppercase text-[11px] sm:text-xs shrink-0">
            Daily Mantra
          </span>
          <div className="flex-1">
            <Marquee pauseOnHover speed={40} gradient={false}>
              <span className="mx-6">
                ब्रह्म मुहूर्ते उत्तिष्ठेत् — begin the day early to align with प्रकृति.
              </span>
              <span className="mx-6">
                आहारशुद्धौ सत्त्वशुद्धिः — when food is pure, the mind becomes clear.
              </span>
              <span className="mx-6">
                सर्वेषां दरिद्राणाम् आरोग्यं प्रथमां संपत्तिः — health is the first wealth.
              </span>
            </Marquee>
          </div>
        </div>
      </section>

      {/* All category sections */}
      {grouped.map(({ category, items }, index) =>
        items.length ? (
          <section key={category} className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl sm:text-2xl font-semibold text-emerald-950">
                {category}
              </h2>
            </div>

            {/* Large Sanskrit quote banner inside section */}
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4 shadow-sm">
              <p className="text-lg sm:text-xl md:text-2xl font-semibold text-emerald-900 mb-1">
                {categoryQuotes[category]}
              </p>
              <p className="text-xs sm:text-sm text-emerald-700">
                A guiding सूक्ति for this category, reminding that healing is a
                slow, intelligent dialogue between शरीर, मन and आहार.
              </p>
            </div>

            {/* Special middle banner for Panchakarma */}
            {category === 'Panchakarma' && (
              <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-700 text-emerald-50 px-5 py-5 flex flex-col md:flex-row gap-4 items-start md:items-center shadow-md">
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-emerald-200 mb-1">
                    पंचकर्म मार्गदर्शन
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mb-1">
                    शोधनं केवल डिटॉक्स नहीं — it resets channels, mind and habits.
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
                    These articles explain how preparation, main कर्म and
                    post-care diet work together, so you never copy protocols
                    blindly and always move with proper वैद्य guidance.
                  </p>
                </div>
                <div className="text-[11px] sm:text-xs bg-emerald-950/40 border border-emerald-500/60 rounded-2xl px-3 py-2">
                  <p className="font-semibold mb-0.5">
                    Note • उपयोगी मार्गदर्शन
                  </p>
                  <p>
                    Educational content only. For any शोधन therapy, take a
                    personalised consultation instead of self-experimenting.
                  </p>
                </div>
              </div>
            )}

            {/* Special middle banner for Diet & Lifestyle */}
            {category === 'Diet & Lifestyle' && (
              <div className="rounded-3xl border border-emerald-100 bg-white px-5 py-5 flex flex-col md:flex-row gap-4 items-start md:items-center shadow-sm">
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-semibold text-emerald-950 mb-1">
                    Ahar • Vihar • Nidra — your daily त्रिमूर्ति.
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-800">
                    Use these posts to design a rhythm that is kind to your
                    Agni: warm, regular meals, a gentle wind‑down in the evening
                    and movement that feels energising instead of exhausting.
                  </p>
                </div>
                <div className="text-xs text-emerald-700">
                  <p className="font-semibold mb-1">Try today</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>One mindful, gadget‑free meal.</li>
                    <li>Five slow breaths before each meal.</li>
                    <li>Light अभ्यंग before bath twice a week.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Kerala-style layout for cards */}
            {items.length > 0 && (
              <>
                {renderFeaturedRow(items[0])}
                {renderSecondaryRow(items.slice(1))}
              </>
            )}

            {/* Per-category banner separator */}
            {bannerConfigs[index] && (
              <BannerSeparator
                imageSrc={bannerConfigs[index].imageSrc}
                title={bannerConfigs[index].title}
                subtitle={bannerConfigs[index].subtitle}
              />
            )}

            {/* Separator micro-quote */}
            {index !== grouped.length - 1 && (
              <div className="pt-2 border-t border-dashed border-emerald-100">
                <p className="mt-3 text-[11px] sm:text-xs text-emerald-700 text-center">
                  स्वल्पं स्वल्पं क्रमशः — small, steady shifts in one area
                  gently transform the rest of your जीवनशैली.
                </p>
              </div>
            )}
          </section>
        ) : null
      )}
    </div>
  );
}
