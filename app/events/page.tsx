"use client";

import { useState } from "react";
import { Section, SectionHeader } from "@/components/section";
import { EventCard } from "@/components/cards/event-card";
import { CTABlock } from "@/components/cta-block";
import { MosaicPattern } from "@/components/mosaic-grid";
import { Button } from "@/components/ui/button";
import { events, pastEvents } from "@/lib/data";
import { cn } from "@/lib/utils";

type FilterType = "all" | "upcoming" | "past";

export default function EventsPage() {
  const [filter, setFilter] = useState<FilterType>("upcoming");

  const featuredEvent = events.find((e) => e.featured);
  const upcomingEvents = events.filter((e) => !e.featured);

  const displayedEvents =
    filter === "past"
      ? pastEvents
      : filter === "upcoming"
        ? upcomingEvents
        : [...events, ...pastEvents];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/5 to-background">
        <MosaicPattern />
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center relative z-10">
            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Community <span className="text-primary">Events</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty">
              Join us for workshops, celebrations, and gatherings that bring our
              community together. There&apos;s always something happening at Newham
              Mosaic.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Event */}
      {featuredEvent && (
        <Section className="bg-muted/30">
          <SectionHeader
            title="Featured Event"
            subtitle="Don't miss our highlighted upcoming event!"
          />
          <div className="mx-auto max-w-3xl">
            <EventCard
              id={featuredEvent.id}
              title={featuredEvent.title}
              date={featuredEvent.date}
              time={featuredEvent.time}
              description={featuredEvent.description}
              location={featuredEvent.location}
              featured={true}
              category={featuredEvent.category}
            />
          </div>
        </Section>
      )}

      {/* Events List */}
      <Section>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row mb-10">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            All Events
          </h2>
          <div className="flex gap-2">
            {(["upcoming", "past", "all"] as FilterType[]).map((filterType) => (
              <Button
                key={filterType}
                variant={filter === filterType ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(filterType)}
                className={cn(
                  "capitalize",
                  filter !== filterType && "text-muted-foreground"
                )}
              >
                {filterType}
              </Button>
            ))}
          </div>
        </div>

        {displayedEvents.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {displayedEvents.map((event) => (
              <EventCard
                key={event.id}
                id={event.id}
                title={event.title}
                date={event.date}
                time={"time" in event ? event.time : undefined}
                description={event.description}
                location={"location" in event ? event.location : undefined}
                category={"category" in event ? event.category : undefined}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-muted/50 p-12 text-center">
            <p className="text-muted-foreground">
              No events found for this filter.
            </p>
          </div>
        )}
      </Section>

      {/* CTA Section */}
      <Section className="bg-muted/30">
        <CTABlock
          title="Want to Host an Event?"
          description="Have an idea for a community event? We'd love to hear from you and help make it happen."
          primaryAction={{
            label: "Propose an Event",
            href: "/contact",
          }}
          secondaryAction={{
            label: "Volunteer at Events",
            href: "/get-involved",
          }}
        />
      </Section>
    </>
  );
}
