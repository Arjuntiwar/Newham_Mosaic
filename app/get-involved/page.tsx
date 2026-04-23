"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Users, Building, Mail, ArrowRight, CheckCircle } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MosaicPattern } from "@/components/mosaic-grid";

const volunteerOpportunities = [
  {
    title: "Event Support",
    description: "Help set up, run, and clean up community events.",
    commitment: "Flexible, per event",
  },
  {
    title: "Youth Mentorship",
    description: "Guide and support young people in our leadership programs.",
    commitment: "2-4 hours/week",
  },
  {
    title: "Garden Helper",
    description: "Tend to our community gardens and share your green thumb.",
    commitment: "2-3 hours/week",
  },
  {
    title: "Senior Companion",
    description: "Visit seniors, make welfare calls, or help with errands.",
    commitment: "2-4 hours/week",
  },
  {
    title: "Language Partner",
    description: "Practice conversation with newcomers learning English.",
    commitment: "1-2 hours/week",
  },
  {
    title: "Skills Workshop Leader",
    description: "Teach computer skills, job prep, or financial literacy.",
    commitment: "2-4 hours/month",
  },
];

const donationTiers = [
  {
    amount: "£10",
    impact: "Provides art supplies for a children's workshop",
  },
  {
    amount: "£25",
    impact: "Feeds 10 people at a community dinner",
  },
  {
    amount: "£50",
    impact: "Sponsors a youth for leadership training",
  },
  {
    amount: "£100",
    impact: "Funds a month of senior outreach visits",
  },
];

export default function GetInvolvedPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center relative z-10">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Get <span className="text-primary">Involved</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              There are many ways to be part of our community. Whether you want
              to volunteer, donate, or partner with us, your contribution makes
              a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to Help */}
      <Section className="bg-muted/30">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="group transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Users className="h-8 w-8" />
              </div>
              <CardTitle className="mt-4 font-serif text-xl">
                Volunteer
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Share your time and skills with the community.
              </p>
              <Button className="mt-4 gap-2" variant="outline" asChild>
                <a href="#volunteer">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="group transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary/20 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                <Heart className="h-8 w-8" />
              </div>
              <CardTitle className="mt-4 font-serif text-xl">Donate</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Support our programs with a financial contribution.
              </p>
              <Button className="mt-4 gap-2" variant="outline" asChild>
                <a href="#donate">
                  Give Now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="group transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/20 text-accent-foreground transition-colors group-hover:bg-accent">
                <Building className="h-8 w-8" />
              </div>
              <CardTitle className="mt-4 font-serif text-xl">Partner</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                Collaborate with us as an organization or business.
              </p>
              <Button className="mt-4 gap-2" variant="outline" asChild>
                <a href="#partner">
                  Partner Up
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Volunteer Section */}
      <Section id="volunteer">
        <SectionHeader
          title="Volunteer Opportunities"
          subtitle="Find the perfect way to share your skills and time with our community."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {volunteerOpportunities.map((opportunity, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <h3 className="font-semibold text-foreground">
                {opportunity.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {opportunity.description}
              </p>
              <p className="mt-3 flex items-center gap-2 text-xs text-primary font-medium">
                <CheckCircle className="h-3.5 w-3.5" />
                {opportunity.commitment}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Donate Section */}
      <Section id="donate" className="bg-muted/30">
        <SectionHeader
          title="Make a Donation"
          subtitle="Every contribution helps us serve more community members and expand our programs."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {donationTiers.map((tier, index) => (
            <Card
              key={index}
              className="text-center transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <p className="font-serif text-3xl font-bold text-primary">
                  {tier.amount}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {tier.impact}
                </p>
                <Button className="mt-4 w-full" variant="outline">
                  Donate {tier.amount}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <p className="text-muted-foreground">
            Want to give a custom amount or set up monthly giving?{" "}
            <Link href="/contact" className="text-primary hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </Section>

      {/* Partner Section */}
      <Section id="partner">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Partner With Us
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We collaborate with businesses, organizations, and institutions
              that share our vision of a stronger, more connected community.
              Partnership opportunities include:
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Corporate volunteering days",
                "Event sponsorship",
                "Skills-based volunteering",
                "In-kind donations",
                "Joint community initiatives",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Button className="mt-8 gap-2" asChild>
              <Link href="/contact">
                Discuss Partnership
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5" />
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 translate-y-8" />
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 -translate-y-4" />
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 translate-y-4" />
          </div>
        </div>
      </Section>

      {/* Contact Form */}
      <Section id="newsletter" className="bg-muted/30">
        <SectionHeader
          title="Sign Up to Get Involved"
          subtitle="Fill out this form and we'll be in touch about opportunities that match your interests."
        />
        <div className="mx-auto max-w-xl">
          {submitted ? (
            <Card className="text-center">
              <CardContent className="py-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                  <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
                  Thank You!
                </h3>
                <p className="mt-3 text-muted-foreground">
                  We&apos;ve received your information and will be in touch soon
                  about opportunities that match your interests.
                </p>
                <Button className="mt-6" variant="outline" asChild>
                  <Link href="/">Return Home</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+44 20 1234 5678"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interest">
                      What are you interested in?
                    </Label>
                    <select
                      id="interest"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={formState.interest}
                      onChange={(e) =>
                        setFormState({ ...formState, interest: e.target.value })
                      }
                      required
                    >
                      <option value="">Select an option</option>
                      <option value="volunteer">Volunteering</option>
                      <option value="donate">Making a Donation</option>
                      <option value="partner">Partnership</option>
                      <option value="newsletter">Newsletter Only</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us a bit about yourself and how you'd like to help..."
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                    />
                  </div>

                  <Button type="submit" className="w-full gap-2">
                    <Mail className="h-4 w-4" />
                    Submit
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </Section>
    </>
  );
}
