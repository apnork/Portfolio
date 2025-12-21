import { useParams, Link } from 'react-router-dom';
import { blogs } from '../data/blogs';

/**
 * Blog detail page component
 * Displays individual blog post (placeholder implementation)
 */
const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (!blog) {
    return (
      <div className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-textPrimary mb-4">Blog Post Not Found</h1>
            <p className="text-textSecondary mb-8">The blog post you're looking for doesn't exist.</p>
            <Link to="/blogs" className="btn-primary">
              Back to Blogs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/blogs"
            className="text-primary hover:text-primaryHover mb-6 inline-block transition-colors duration-200"
          >
            ← Back to Blogs
          </Link>

          <article className="card-base p-8 md:p-12">
            <div className="mb-6">
              <span className="text-sm font-medium text-primary bg-bgSoft px-3 py-1 rounded-full inline-block mb-4">
                {blog.category}
              </span>
              <h1 className="text-4xl font-bold text-textPrimary mb-4">{blog.title}</h1>
              <div className="flex items-center gap-4 text-sm text-textSecondary/70">
                <span>{formatDate(blog.publishDate)}</span>
                <span>•</span>
                <span>{blog.readTime}</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-textSecondary leading-relaxed mb-6">{blog.description}</p>
              <p className="text-textSecondary">
                This is a placeholder blog post. In a production environment, this would contain
                the full blog content. The blog post content would be stored in a CMS or markdown
                files and rendered here.
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;

