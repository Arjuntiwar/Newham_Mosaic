import { Card, CardContent } from "@/components/ui/card";

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
}

export function TeamCard({ name, role, bio }: TeamCardProps) {
  // Generate initials for placeholder
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20">
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-primary text-2xl font-semibold">
            {initials}
          </div>
        </div>
      </div>
      <CardContent className="p-5 text-center">
        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="mt-1 text-sm font-medium text-primary">{role}</p>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {bio}
        </p>
      </CardContent>
    </Card>
  );
}
