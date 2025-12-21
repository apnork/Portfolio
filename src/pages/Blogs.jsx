import BlogCard from '../components/BlogCard';
import { blogs } from '../data/blogs';

/**
 * Blogs page component
 * Displays list of blog posts
 */
const Blogs = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-textPrimary mb-4 text-center">Blogs</h1>
        <p className="text-lg text-textSecondary mb-12 text-center max-w-3xl mx-auto">
          Technical articles and insights on data engineering, cloud platforms, and best practices.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;

