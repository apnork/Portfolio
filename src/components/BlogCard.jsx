import { Link } from 'react-router-dom';

/**
 * Reusable blog card component
 * Displays blog post information with link to detail page
 */
const BlogCard = ({ blog }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <Link to={`/blogs/${blog.id}`} className="block h-full">
      <div className="card-base p-6 h-full">
        <div className="flex justify-between items-start mb-3">
          <span className="text-xs font-medium text-primary bg-bgSoft px-3 py-1 rounded-full">
            {blog.category}
          </span>
          <span className="text-xs text-textSecondary/70">{blog.readTime}</span>
        </div>
        <h3 className="text-xl font-semibold text-textPrimary mb-2 hover:text-primary transition-colors duration-200">
          {blog.title}
        </h3>
        <p className="text-sm text-textSecondary mb-4 leading-relaxed">{blog.description}</p>
        <p className="text-xs text-textSecondary/60">{formatDate(blog.publishDate)}</p>
      </div>
    </Link>
  );
};

export default BlogCard;

