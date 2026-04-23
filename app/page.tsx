import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/section";
import { EventCard } from "@/components/cards/event-card";
import { BlogCard } from "@/components/cards/blog-card";
import { ProgramCard } from "@/components/cards/program-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { CTABlock } from "@/components/cta-block";
import { StatsSection } from "@/components/stats-section";
import { MosaicGrid, MosaicPattern } from "@/components/mosaic-grid";
import { events, blogPosts, programs, testimonials } from "@/lib/data";

export default function HomePage() {
  const upcomingEvents = events.slice(0, 4);
  const latestPosts = blogPosts.slice(0, 3);
  const featuredPrograms = programs.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                </span>
                Building Community Together
              </div>
              <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
                Creating a{" "}
                <span className="text-primary">Mosaic of Hope</span>{" "}
                in Newham
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty">
                We bring together people from all walks of life to build
                stronger connections, celebrate diversity, and create lasting
                positive change in our community.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="gap-2" asChild>
                  <Link href="/get-involved">
                    Join Our Community
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/events">Explore Events</Link>
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />
              <div className="relative p-8">
                <MosaicGrid variant="hero" className="rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <Section className="bg-muted/50">
        <SectionHeader
          title="Our Community Impact"
          subtitle="Together, we're making a difference in Newham and beyond. Here's how our collective action creates change."
        />
        <StatsSection />
      </Section>

      {/* Featured Programs Section */}
      <Section>
        <SectionHeader
          title="Programs That Make a Difference"
          subtitle="From youth leadership to senior support, our programs address real community needs."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPrograms.map((program) => (
            <ProgramCard
              key={program.id}
              id={program.id}
              title={program.title}
              description={program.description}
              icon={program.icon}
              features={program.features}
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/programs" className="gap-2">
              View All Programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Upcoming Events Section */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Upcoming Events"
          subtitle="Join us for workshops, celebrations, and community gatherings that bring us together."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {upcomingEvents.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              title={event.title}
              date={event.date}
              time={event.time}
              description={event.description}
              location={event.location}
              featured={event.featured}
              category={event.category}
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/events" className="gap-2">
              See All Events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Blog Preview Section */}
      <Section>
        <SectionHeader
          title="Stories from Our Community"
          subtitle="Read about the people, projects, and progress shaping our neighborhood."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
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
        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/blog" className="gap-2">
              Read More Stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <SectionHeader
          title="Voices of Our Community"
          subtitle="Hear from the people whose lives have been touched by Newham Mosaic."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
            />
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <CTABlock
          title="Ready to Make a Difference?"
          description="Whether you want to volunteer, donate, or simply connect with your neighbors, there's a place for you at Newham Mosaic."
          primaryAction={{
            label: "Get Involved Today",
            href: "/get-involved",
          }}
          secondaryAction={{
            label: "Contact Us",
            href: "/contact",
          }}
          variant="primary"
        />
      </Section>
    </>
  );
}
