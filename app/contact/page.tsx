"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, CheckCircle, Send } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MosaicPattern } from "@/components/mosaic-grid";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Community Lane", "Newham, London E15 1AB"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+44 20 1234 5678", "Mon-Fri, 9am-5pm"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@newhammosaic.org", "info@newhammosaic.org"],
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Monday - Friday: 9am - 5pm", "Saturday: 10am - 2pm"],
  },
];

const faqItems = [
  {
    question: "How can I become a volunteer?",
    answer:
      "Fill out the form on our Get Involved page and we'll match you with opportunities that fit your skills and schedule.",
  },
  {
    question: "Do you accept corporate donations?",
    answer:
      "Yes! We welcome donations from businesses and organizations. Contact us to discuss partnership and sponsorship opportunities.",
  },
  {
    question: "Can I host an event at your facilities?",
    answer:
      "Community members can book our spaces for appropriate events. Contact us with details about your event for availability.",
  },
  {
    question: "How do I sign up for programs?",
    answer:
      "Most programs have open enrollment. Visit our Programs page for details or contact us for specific program information.",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center relative z-10">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Have questions, ideas, or just want to say hello? We&apos;d love to
              hear from you. Reach out through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <Section className="bg-muted/30">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item, index) => (
            <Card
              key={index}
              className="text-center transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <CardContent className="p-6">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">
                  {item.title}
                </h3>
                {item.details.map((detail, detailIndex) => (
                  <p
                    key={detailIndex}
                    className="mt-1 text-sm text-muted-foreground"
                  >
                    {detail}
                  </p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact Form & Map */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
              Send Us a Message
            </h2>
            <p className="mt-2 text-muted-foreground">
              Fill out the form below and we&apos;ll get back to you as soon as
              possible.
            </p>

            {submitted ? (
              <Card className="mt-8 text-center">
                <CardContent className="py-12">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-bold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="mt-3 text-muted-foreground">
                    Thank you for reaching out. We&apos;ll respond within 1-2 business
                    days.
                  </p>
                  <Button
                    className="mt-6"
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                    }}
                  >
                    Send Another Message
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="mt-8">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name</Label>
                        <Input
                          id="name"
                          placeholder="John Smith"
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
                          placeholder="john@example.com"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              email: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="How can we help?"
                        value={formState.subject}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            subject: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your inquiry..."
                        rows={5}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            message: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Map Placeholder */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
              Find Us
            </h2>
            <p className="mt-2 text-muted-foreground">
              We&apos;re located in the heart of Newham, easily accessible by public
              transport.
            </p>
            <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10">
                <div className="text-center">
                  <MapPin className="mx-auto h-12 w-12 text-primary/50" />
                  <p className="mt-4 text-muted-foreground">
                    Interactive map placeholder
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    123 Community Lane, Newham E15 1AB
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-muted/50 p-4">
              <h4 className="font-medium text-foreground">Getting Here</h4>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li>5 min walk from Stratford Station (Elizabeth, Jubilee, Central lines)</li>
                <li>Bus routes 25, 86, 104 stop nearby</li>
                <li>Limited parking available on side streets</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="bg-muted/30">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Quick answers to common questions."
        />
        <div className="mx-auto max-w-3xl space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="rounded-xl bg-card p-6 shadow-sm">
              <h3 className="font-semibold text-foreground">{item.question}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-muted-foreground">
            Still have questions?{" "}
            <a href="#" className="text-primary hover:underline">
              Check our full FAQ
            </a>{" "}
            or{" "}
            <Link href="/get-involved" className="text-primary hover:underline">
              get in touch
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
