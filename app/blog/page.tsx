import { Section, SectionHeader } from "@/components/section";
import { BlogCard } from "@/components/cards/blog-card";
import { CTABlock } from "@/components/cta-block";
import { MosaicPattern } from "@/components/mosaic-grid";
import { blogPosts } from "@/lib/data";

export const metadata = {
  title: "Blog - Newham Mosaic",
  description:
    "Stories, news, and insights from our community. Read about the people and projects making a difference in Newham.",
};

export default function BlogPage() {
  const categories = [...new Set(blogPosts.map((post) => post.category))];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-accent/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center relative z-10">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Community <span className="text-primary">Stories</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              News, insights, and stories from the heart of our community.
              Discover the people and projects making Newham a better place.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <Section className="py-8 bg-muted/30">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-muted-foreground">Browse by topic:</span>
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full bg-card px-4 py-1.5 text-sm font-medium text-foreground shadow-sm"
            >
              {category}
            </span>
          ))}
        </div>
      </Section>

      {/* Blog Grid */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              slug={post.slug}
              title={post.title}
              excerpt={post.excerpt}
              author={post.author}
              date={post.date}
              category={post.category}
            />
          ))}
        </div>
      </Section>

      {/* Newsletter CTA */}
      <Section className="bg-muted/30">
        <CTABlock
          title="Stay Updated"
          description="Subscribe to our newsletter for the latest community news, event announcements, and inspiring stories delivered to your inbox."
          primaryAction={{
            label: "Subscribe Now",
            href: "/get-involved#newsletter",
          }}
          variant="secondary"
        />
      </Section>
    </>
  );
}
