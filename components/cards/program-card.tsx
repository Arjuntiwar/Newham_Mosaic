import Link from "next/link";
import { ArrowRight, Users, Leaf, Globe, Heart, Briefcase, Sparkles } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const iconMap = {
  users: Users,
  leaf: Leaf,
  globe: Globe,
  heart: Heart,
  briefcase: Briefcase,
  sparkles: Sparkles,
};

interface ProgramCardProps {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export function ProgramCard({
  id,
  title,
  description,
  icon,
  features,
}: ProgramCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Users;

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardContent className="flex-1 p-6">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <IconComponent className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-serif text-xl font-semibold text-foreground">
          {title}
        </h3>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        <ul className="mt-4 space-y-2">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="border-t border-border bg-muted/30 px-6 py-4">
        <Button variant="ghost" className="group/btn gap-2" asChild>
          <Link href={`/programs#program-${id}`}>
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
