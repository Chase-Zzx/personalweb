"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Blog() {
  const { t } = useLanguage();

  const posts = [
    {
      title: t.blog.posts[0].title,
      date: "January 25, 2026",
      excerpt: t.blog.posts[0].excerpt,
      slug: "/blog/from-chatting-to-programming",
    },
    {
      title: t.blog.posts[1].title,
      date: "December 15, 2024",
      excerpt: t.blog.posts[1].excerpt,
      slug: "#",
    },
    {
      title: t.blog.posts[2].title,
      date: "October 22, 2024",
      excerpt: t.blog.posts[2].excerpt,
      slug: "#",
    },
    {
      title: t.blog.posts[3].title,
      date: "September 05, 2024",
      excerpt: t.blog.posts[3].excerpt,
      slug: "#",
    },
  ];

  return (
    <section id="blog" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-12 tracking-tight font-heading">{t.blog.title}</h2>
      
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
           {t.blog.read_all} <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
