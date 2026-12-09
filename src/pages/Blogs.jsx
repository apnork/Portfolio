import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import PageShell from '../components/PageShell';

/** /blogs — kept as a route. Shows published notes only; with none, says so and points to real material. */
const Blogs = () => (
  <PageShell
    title="Notes"
    label="Notes"
    heading="Technical notes"
    intro={blogs.length ? 'Write-ups on migrations, modelling and platform work.' : 'Nothing is published here yet.'}
  >
    {blogs.length > 0 ? (
      <ul className="border-b border-line">
        {blogs.map((post) => (
          <li key={post.id} className="border-t border-line py-6">
            <h2 className="text-h3">
              <Link to={`/blogs/${post.id}`} className="link-plain">{post.title}</Link>
            </h2>
            <p className="mt-2 max-w-prose text-muted">{post.description}</p>
          </li>
        ))}
      </ul>
    ) : (
      <p className="max-w-prose">
        Technical write-ups will appear here once they are written and reviewed. Until then, the{' '}
        <Link to="/projects">project case studies</Link> describe the work in detail, or you can{' '}
        <Link to="/contact">get in touch</Link>.
      </p>
    )}
  </PageShell>
);

export default Blogs;
