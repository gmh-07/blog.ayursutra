// src/pages/BlogDetailsPage.jsx
import { useParams, Link } from 'react-router-dom';
import ScrollToTop from '../components/ScrollToTop';

export default function BlogDetailsPage({ blogs }) {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="space-y-4">
        <p className="text-lg font-semibold">Blog not found.</p>
        <Link to="/" className="text-emerald-700 underline">
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-5xl mx-auto mt-12">
      <ScrollToTop/>
      <p className="text-xs uppercase tracking-wide text-emerald-700 mb-1">
        {blog.category} •{' '}
        {blog.language === 'hi'
          ? 'हिन्दी'
          : blog.language === 'mixed'
          ? 'हिन्दी + English'
          : 'English'}
      </p>

      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        {blog.title}
      </h1>
      {blog.subtitle && (
        <p className="text-slate-600 mb-3">{blog.subtitle}</p>
      )}

      <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
        <span>{blog.author}</span>
        <span>•</span>
        <span>{blog.readTimeMinutes} min read</span>
        <span>•</span>
        <span>{new Date(blog.publishedDate).toLocaleDateString()}</span>
      </div>

      <img
        src={blog.heroImage}
        alt={blog.title}
        className="w-full rounded-xl mb-6 object-cover max-h-96"
      />

      <div className="space-y-6 text-[15px] leading-7 text-slate-800">
        {blog.contentSections.map((sec, idx) => (
          <section key={idx} className="space-y-2">
            {sec.heading && (
              <h2 className="text-xl font-semibold text-slate-900">
                {sec.heading}
              </h2>
            )}
            <p>{sec.body}</p>
            {sec.image && (
              <img
                src={sec.image}
                alt={sec.heading}
                className="w-full rounded-lg mt-2 object-cover"
              />
            )}
          </section>
        ))}
      </div>

      <div className="mt-8">
        <Link to="/" className="text-emerald-700 underline text-sm">
          ← Back to all blogs
        </Link>
      </div>
    </article>
  );
}
