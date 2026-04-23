import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
}

export function BlogCard({
  slug,
  title,
  excerpt,
  author,
  date,
  category,
}: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 h-full">
      <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
        <div className="flex h-full w-full items-center justify-center">
          <div className="grid grid-cols-3 gap-1 p-8 opacity-60">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="h-8 w-8 rounded-sm"
                style={{
                  backgroundColor: `hsl(${(i * 40) % 360}, 60%, 70%)`,
                  opacity: 0.6 + (i % 3) * 0.15,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="secondary" className="font-normal">
            {category}
          </Badge>
          <span className="text-border">|</span>
          <span>{formattedDate}</span>
        </div>
        <h3 className="mt-3 font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
          <Link href={`/blog/${slug}`}>{title}</Link>
        </h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">By {author}</span>
          <Link
            href={`/blog/${slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Read more
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
