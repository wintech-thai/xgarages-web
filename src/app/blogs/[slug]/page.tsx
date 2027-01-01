import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { notFound } from "next/navigation";
import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { SiteFooter } from "@/components/SiteFooter";
import { Calendar, ArrowLeft, Tag } from "lucide-react";
import type { Metadata } from "next";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeExternalLinks from "rehype-external-links";
import rehypeStringify from "rehype-stringify";
import ArticleContent from "@/components/blog/article-content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} — X Garages ผลงาน`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
  };
}

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeExternalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return result.toString();
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const contentHtml = await markdownToHtml(post.content);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-stone-950">
      <div className="fixed top-20 right-10 w-96 h-96 bg-primary-600/8 rounded-full blur-3xl pointer-events-none" />

      <NavBar />

      <main className="container mx-auto px-4 py-24 mt-8 relative z-10 max-w-3xl">
        {/* Back */}
        <Link
          href="/blogs/page/1"
          className="inline-flex items-center gap-2 text-stone-400 hover:text-primary-400 text-sm mb-10 transition-colors"
        >
          <ArrowLeft size={14} /> กลับไปหน้าผลงาน
        </Link>

        {/* Cover image */}
        {post.coverImage && (
          <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20 px-2.5 py-1 rounded-full flex items-center gap-1"
            >
              <Tag size={10} />
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-snug">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-4 text-stone-500 text-sm mb-10 pb-8 border-b border-stone-800">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            {new Date(post.date).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}
          </span>
          <span>{post.author}</span>
        </div>

        {/* Content */}
        <ArticleContent
          html={contentHtml}
          className="prose prose-invert prose-lime max-w-none
            prose-headings:font-bold prose-headings:text-white
            prose-p:text-stone-300 prose-p:leading-relaxed
            prose-a:text-primary-400 prose-a:no-underline hover:prose-a:underline
            prose-code:text-amber-300 prose-code:bg-stone-800/60 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
            prose-pre:bg-stone-800/80 prose-pre:border prose-pre:border-stone-700/50 prose-pre:rounded-xl
            prose-pre:whitespace-pre-wrap prose-pre:break-words prose-pre:overflow-x-hidden
            [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:rounded-none [&_pre_code]:text-inherit [&_pre_code]:whitespace-pre-wrap [&_pre_code]:break-words
            prose-blockquote:border-primary-500 prose-blockquote:text-stone-400
            prose-strong:text-white prose-li:text-stone-300
            prose-img:rounded-lg prose-img:shadow-lg prose-img:mx-auto"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
