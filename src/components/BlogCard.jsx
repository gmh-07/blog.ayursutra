// src/components/BlogCard.jsx
import { Link } from 'react-router-dom';

export default function BlogCard({ blog }) {
  return (
    <article
      className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col hover:shadow-md transition"
      style={{ borderTop: `4px solid ${blog.accentColor}` }}
    >
      <Link to={`/blogs/${blog.slug}`}>
        <img
          src={blog.thumbnailImage}
          alt={blog.title}
          className="h-44 w-full object-cover"
        />
      </Link>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs uppercase tracking-wide text-emerald-700">
          {blog.category} • {blog.language === 'hi' ? 'हिन्दी' : blog.language === 'mixed' ? 'हिन्दी + English' : 'English'}
        </p>
        <Link to={`/blogs/${blog.slug}`}>
          <h3 className="font-semibold text-slate-900 line-clamp-2">
            {blog.title}
          </h3>
        </Link>
        {blog.subtitle && (
          <p className="text-xs text-slate-500 line-clamp-2">
            {blog.subtitle}
          </p>
        )}
        <p className="text-sm text-slate-600 line-clamp-3">{blog.excerpt}</p>
        <div className="mt-auto flex justify-between items-center text-xs text-slate-500 pt-2">
          <span>{blog.author}</span>
          <span>{blog.readTimeMinutes} min read</span>
        </div>
      </div>
    </article>
  );
}
