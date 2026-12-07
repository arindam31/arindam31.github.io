import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { blogPosts } from "../data/blogs";

type FeaturedItem = {
  kind: "Project" | "Testing demo" | "Blog post";
  title: string;
  description: string;
  image?: string;
  tags: string[];
  href: string;
  external?: boolean;
  cta: string;
};

function buildFeaturedItems(): FeaturedItem[] {
  const items: FeaturedItem[] = [];

  const project = projects[0];
  if (project) {
    items.push({
      kind: "Project",
      title: project.title,
      description: project.shortDescription ?? project.description,
      image: project.images?.[0],
      tags: (project.skills ?? []).slice(0, 4).map((s) => s.title),
      href: project.url ?? project.github ?? "#",
      external: true,
      cta: "View on GitHub →",
    });
  }

  items.push({
    kind: "Testing demo",
    title: "Automated Testing with Pytest + Allure",
    description:
      "Testing gRPC services on an embedded hardware system, with Allure reports tagged by test case ID, severity, and feature.",
    image: "/screenshots/Pytest_Projects/grpc_test_suite.png",
    tags: ["Pytest", "Allure", "gRPC"],
    href: "/testing-demos",
    cta: "See the demo →",
  });

  // Blog posts are stored oldest-first; the last one is the newest.
  const latestPost = blogPosts[blogPosts.length - 1];
  if (latestPost) {
    items.push({
      kind: "Blog post",
      title: latestPost.title,
      description: latestPost.description,
      image: latestPost.coverImage,
      tags: latestPost.tags,
      href: `/blogs/${latestPost.slug}`,
      cta: "Read the post →",
    });
  }

  return items;
}

function FeaturedCard({ item }: { item: FeaturedItem }) {
  const linkClass =
    "mt-auto pt-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline";

  return (
    <article className="flex flex-col h-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {item.image && (
        <img
          src={item.image}
          alt={`${item.title} screenshot`}
          loading="lazy"
          className="w-full h-36 object-cover object-top border-b border-gray-200 dark:border-gray-700"
        />
      )}

      <div className="flex flex-col flex-1 p-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">
          {item.kind}
        </span>
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-3">
          {item.description}
        </p>

        <ul className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="px-2 py-0.5 text-xs font-medium rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
            >
              {tag}
            </li>
          ))}
        </ul>

        {item.external ? (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {item.cta}
          </a>
        ) : (
          <Link to={item.href} className={linkClass}>
            {item.cta}
          </Link>
        )}
      </div>
    </article>
  );
}

export default function FeaturedWorkSection() {
  const items = buildFeaturedItems();

  return (
    <section id="featured-work" className="mb-12">
      <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
        Featured Work
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <FeaturedCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
