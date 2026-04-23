import Link from "next/link";
import { ArrowRight, Users, Leaf, Globe, Heart, Briefcase, Sparkles, CheckCircle } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTABlock } from "@/components/cta-block";
import { MosaicPattern } from "@/components/mosaic-grid";
import { programs } from "@/lib/data";

const iconMap = {
  users: Users,
  leaf: Leaf,
  globe: Globe,
  heart: Heart,
  briefcase: Briefcase,
  sparkles: Sparkles,
};

export const metadata = {
  title: "Programs - Newham Mosaic",
  description:
    "Explore our community programs including youth leadership, community gardens, language exchange, senior support, and more.",
};

export default function ProgramsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center relative z-10">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Programs & <span className="text-primary">Initiatives</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              From youth empowerment to senior support, our programs address
              real community needs and create lasting positive change.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <Section>
        <div className="space-y-16">
          {programs.map((program, index) => {
            const IconComponent =
              iconMap[program.icon as keyof typeof iconMap] || Users;
            const isEven = index % 2 === 0;

            return (
              <div
                key={program.id}
                id={`program-${program.id}`}
                className="scroll-mt-24"
              >
                <Card className="overflow-hidden">
                  <div
                    className={`grid gap-8 lg:grid-cols-2 ${
                      !isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Image/Visual */}
                    <div
                      className={`aspect-[4/3] lg:aspect-auto bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 flex items-center justify-center ${
                        !isEven ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-card/80 backdrop-blur shadow-lg">
                        <IconComponent className="h-12 w-12 text-primary" />
                      </div>
                    </div>

                    {/* Content */}
                    <CardContent
                      className={`p-8 lg:p-10 flex flex-col justify-center ${
                        !isEven ? "lg:order-1" : ""
                      }`}
                    >
                      <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                        {program.title}
                      </h2>
                      <p className="mt-4 text-muted-foreground leading-relaxed">
                        {program.description}
                      </p>

                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {program.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle className="h-4 w-4 text-secondary shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <div className="mt-8">
                        <Button className="gap-2" asChild>
                          <Link href="/get-involved">
                            Get Involved
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Impact Section */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Program Impact"
          subtitle="See how our programs are making a difference in Newham."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-card p-8 text-center shadow-sm">
            <p className="font-serif text-4xl font-bold text-primary">2,500+</p>
            <p className="mt-2 text-muted-foreground">Youth reached annually</p>
          </div>
          <div className="rounded-2xl bg-card p-8 text-center shadow-sm">
            <p className="font-serif text-4xl font-bold text-secondary">5</p>
            <p className="mt-2 text-muted-foreground">Community gardens</p>
          </div>
          <div className="rounded-2xl bg-card p-8 text-center shadow-sm">
            <p className="font-serif text-4xl font-bold text-primary">15+</p>
            <p className="mt-2 text-muted-foreground">Languages supported</p>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <CTABlock
          title="Start Your Own Program"
          description="Have an idea for a community program? We love partnering with passionate individuals and organizations to bring new initiatives to life."
          primaryAction={{
            label: "Propose a Program",
            href: "/contact",
          }}
          secondaryAction={{
            label: "Become a Partner",
            href: "/get-involved#partner",
          }}
          variant="primary"
        />
      </Section>
    </>
  );
}
