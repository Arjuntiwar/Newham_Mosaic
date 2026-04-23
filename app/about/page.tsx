import { Section, SectionHeader } from "@/components/section";
import { TeamCard } from "@/components/cards/team-card";
import { StatsSection } from "@/components/stats-section";
import { CTABlock } from "@/components/cta-block";
import { MosaicPattern } from "@/components/mosaic-grid";
import { team, values } from "@/lib/data";
import { Heart, Users, Lightbulb, TreeDeciduous } from "lucide-react";

const valueIcons = {
  Inclusivity: Heart,
  Empowerment: Lightbulb,
  Connection: Users,
  Sustainability: TreeDeciduous,
};

export const metadata = {
  title: "About Us - Newham Mosaic",
  description:
    "Learn about Newham Mosaic, our mission to build stronger communities, and the dedicated team making it happen.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center relative z-10">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Our Story of{" "}
              <span className="text-primary">Community Building</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Founded by neighbors who believed in the power of connection,
              Newham Mosaic has grown into a vibrant organization serving
              thousands across our diverse community.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              How It All Began
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                In 2015, a group of neighbors in Newham noticed something
                troubling: despite living in one of London&apos;s most diverse
                boroughs, many residents felt isolated and disconnected from
                their community.
              </p>
              <p>
                What started as a simple neighborhood gathering in a local park
                has blossomed into Newham Mosaic—a nonprofit organization that
                brings together people from over 100 cultural backgrounds
                through programs, events, and initiatives that celebrate our
                differences while building on our shared humanity.
              </p>
              <p>
                Today, we serve over 5,000 community members annually,
                supported by more than 150 dedicated volunteers who believe that
                stronger connections create stronger communities.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10" />
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-secondary/30 to-secondary/10 translate-y-8" />
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/30 to-accent/10 -translate-y-4" />
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 translate-y-4" />
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section className="bg-muted/30">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-card p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Lightbulb className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-foreground">
              Our Mission
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              To build a more connected, inclusive, and resilient Newham by
              creating spaces and programs that bring people together, celebrate
              diversity, and empower individuals to become active participants
              in their community&apos;s wellbeing.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/20 text-secondary">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-foreground">
              Our Vision
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A Newham where every resident feels they belong, where cultural
              diversity is our greatest strength, and where neighbors support
              neighbors through all of life&apos;s challenges and celebrations.
            </p>
          </div>
        </div>
      </Section>

      {/* Values Section */}
      <Section>
        <SectionHeader
          title="Our Values"
          subtitle="The principles that guide everything we do at Newham Mosaic."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const IconComponent =
              valueIcons[value.title as keyof typeof valueIcons] || Heart;
            return (
              <div
                key={index}
                className="group rounded-2xl bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Impact Stats */}
      <Section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <SectionHeader
          title="Our Impact in Numbers"
          subtitle="Measuring the difference we make together."
        />
        <StatsSection />
      </Section>

      {/* Team Section */}
      <Section>
        <SectionHeader
          title="Meet Our Team"
          subtitle="The dedicated people who make Newham Mosaic possible."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <TeamCard
              key={member.id}
              name={member.name}
              role={member.role}
              bio={member.bio}
            />
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="bg-muted/30">
        <CTABlock
          title="Join Our Team"
          description="We're always looking for passionate individuals who want to make a difference. Whether as a volunteer, partner, or staff member, there's a place for you."
          primaryAction={{
            label: "View Opportunities",
            href: "/get-involved",
          }}
          secondaryAction={{
            label: "Contact Us",
            href: "/contact",
          }}
        />
      </Section>
    </>
  );
}
