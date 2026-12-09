import { Navigate, useParams } from 'react-router-dom';
import { blogs } from '../data/blogs';
import PageShell from '../components/PageShell';

/** /blogs/:id — old URLs from the previous site. Unpublished or unknown ids redirect to the notes index. */
const BlogDetail = () => {
  const { id } = useParams();
  const post = blogs.find((b) => String(b.id) === id);
  if (!post) return <Navigate to="/blogs" replace />;

  return (
    <PageShell title={post.title} label={`Notes · ${post.category}`} intro={post.description}>
      <div className="prose-body max-w-prose border-t border-line pt-6">{post.body}</div>
    </PageShell>
  );
};

export default BlogDetail;
