// src/pages/CategoryPage.jsx
import { useParams } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import ScrollToTop from '../components/ScrollToTop';

function fromSlug(slug) {
  // reverse of Navbar slug logic
  const text = slug.replace(/-/g, ' ');
  if (text === 'kerala ayurveda') return 'Kerala Ayurveda';
  if (text === 'diet lifestyle') return 'Diet & Lifestyle';
  if (text === 'herbs remedies') return 'Herbs & Remedies';
  if (text === 'beauty skincare') return 'Beauty & Skincare';
  if (text === 'yoga meditation') return 'Yoga & Meditation';
  if (text === 'healthy living') return 'Healthy Living';
  return text
    .split(' ')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ');
}

export default function CategoryPage({ blogs }) {
  const { categorySlug } = useParams();
  const categoryName = categorySlug ? fromSlug(categorySlug) : 'All';

  const list =
    categoryName === 'All'
      ? blogs
      : blogs.filter((b) => b.category === categoryName);

  return (
    <div>
      <ScrollToTop/>
      <h1 className="mt-12 text-2xl font-semibold mb-4">{categoryName}</h1>
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}
