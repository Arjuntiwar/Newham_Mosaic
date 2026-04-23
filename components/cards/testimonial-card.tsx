import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
}

export function TestimonialCard({ quote, author, role }: TestimonialCardProps) {
  return (
    <Card className="h-full bg-card/50 backdrop-blur">
      <CardContent className="p-6">
        <Quote className="h-8 w-8 text-primary/30" />
        <blockquote className="mt-4 text-foreground leading-relaxed italic">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
            {author.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <p className="font-medium text-foreground">{author}</p>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
