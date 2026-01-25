import Link from "next/link";

const posts = [
  {
    title: "From Chatting to Programming: Treating Prompts as Reusable Software Assets",
    date: "January 25, 2026",
    excerpt: "Why editing a single prompt is superior to multi-turn conversations, and how to overcome LLM limitations through modular thinking.",
    slug: "/blog/from-chatting-to-programming",
  },
  {
    title: "Understanding Large Language Models: A Beginner's Guide",
    date: "December 15, 2024",
    excerpt: "An introduction to how LLMs work, from tokenization to attention mechanisms, explained in simple terms.",
    slug: "#",
  },
  {
    title: "My Journey into Product Management",
    date: "October 22, 2024",
    excerpt: "Transitioning from engineering to product management: lessons learned, challenges faced, and tips for aspiring PMs.",
    slug: "#",
  },
  {
    title: "Optimizing React Performance for High-Scale Applications",
    date: "September 05, 2024",
    excerpt: "Deep dive into React.memo, useMemo, and useCallback to reduce unnecessary re-renders in complex dashboards.",
    slug: "#",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-12 tracking-tight font-heading">Recent Posts</h2>
      
      <div className="grid gap-10 md:grid-cols-1 max-w-3xl">
        {posts.map((post, index) => (
          <article key={index} className="group relative flex flex-col items-start">
             <div className="flex items-center gap-x-4 text-xs">
                <time dateTime="2024-12-15" className="text-gray-500">
                  {post.date}
                </time>
             </div>
             <h3 className="mt-3 text-xl font-semibold leading-6 text-gray-900 group-hover:text-blue-600 transition-colors font-heading">
                <Link href={post.slug}>
                  <span className="absolute inset-0" />
                  {post.title}
                </Link>
             </h3>
             <p className="mt-5 line-clamp-3 text-[17px] leading-[1.6] text-gray-800 font-serif">
                {post.excerpt}
             </p>
          </article>
        ))}
      </div>
      
      <div className="mt-10">
        <Link href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-500">
           Read all posts <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}

