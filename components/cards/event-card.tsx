import Link from "next/link";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface EventCardProps {
  id: number;
  title: string;
  date: string;
  time?: string;
  description: string;
  location?: string;
  featured?: boolean;
  category?: string;
  compact?: boolean;
}

export function EventCard({
  id,
  title,
  date,
  time,
  description,
  location,
  featured,
  category,
  compact = false,
}: EventCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  if (compact) {
    return (
      <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
        <CardContent className="p-5">
          <div className="flex gap-4">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="text-2xl font-bold leading-none">
                {new Date(date).getDate()}
              </span>
              <span className="text-xs uppercase">
                {new Date(date).toLocaleDateString("en-GB", { month: "short" })}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {title}
              </h3>
              {time && (
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  {time}
                </p>
              )}
              {location && (
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground line-clamp-1">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {location}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1",
        featured && "ring-2 ring-primary/20"
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {category && (
              <Badge variant="secondary" className="mb-3">
                {category}
              </Badge>
            )}
            <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {title}
            </h3>
            <div className="mt-3 space-y-1.5">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 text-primary" />
                {formattedDate}
              </p>
              {time && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  {time}
                </p>
              )}
              {location && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  {location}
                </p>
              )}
            </div>
            <p className="mt-4 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {description}
            </p>
          </div>
          {featured && (
            <Badge className="shrink-0 bg-primary text-primary-foreground">
              Featured
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="border-t border-border bg-muted/30 px-6 py-4">
        <Button variant="ghost" className="group/btn ml-auto gap-2" asChild>
          <Link href={`/events/${id}`}>
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
