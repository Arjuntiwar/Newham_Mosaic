import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/section";
import { BlogCard } from "@/components/cards/blog-card";
import { MosaicPattern } from "@/components/mosaic-grid";
import { blogPosts } from "@/lib/data";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found - Newham Mosaic",
    };
  }

  return {
    title: `${post.title} - Newham Mosaic Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="mx-auto max-w-3xl relative z-10">
            <Button variant="ghost" size="sm" className="mb-6 -ml-2" asChild>
              <Link href="/blog" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Link>
            </Button>

            <Badge variant="secondary" className="mb-4">
              {post.category}
            </Badge>

            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Tag className="h-4 w-4" />
                {post.authorRole}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formattedDate}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <Section className="py-12 md:py-16">
        <article className="mx-auto max-w-3xl">
          <div
            className="prose prose-lg prose-slate max-w-none
              prose-headings:font-serif prose-headings:text-foreground
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground
              prose-ul:text-muted-foreground prose-li:text-muted-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share Section */}
          <div className="mt-12 rounded-2xl bg-muted/50 p-6">
            <p className="font-medium text-foreground">Share this article</p>
            <div className="mt-3 flex gap-3">
              <Button variant="outline" size="sm">
                Share on Twitter
              </Button>
              <Button variant="outline" size="sm">
                Share on Facebook
              </Button>
              <Button variant="outline" size="sm">
                Copy Link
              </Button>
            </div>
          </div>
        </article>
      </Section>

      {/* Related Posts */}
      <Section className="bg-muted/30">
        <div className="mb-10">
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            More Stories
          </h2>
          <p className="mt-2 text-muted-foreground">
            Continue exploring our community stories.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {relatedPosts.map((relatedPost) => (
            <BlogCard
              key={relatedPost.id}
              slug={relatedPost.slug}
              title={relatedPost.title}
              excerpt={relatedPost.excerpt}
              author={relatedPost.author}
              date={relatedPost.date}
              category={relatedPost.category}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
