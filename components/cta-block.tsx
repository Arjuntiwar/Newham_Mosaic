import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CTABlockProps {
  title: string;
  description: string;
  primaryAction: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  variant?: "default" | "primary" | "secondary";
}

export function CTABlock({
  title,
  description,
  primaryAction,
  secondaryAction,
  variant = "default",
}: CTABlockProps) {
  const bgClasses = {
    default: "bg-muted",
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
  };

  return (
    <div className={`rounded-2xl p-8 md:p-12 ${bgClasses[variant]}`}>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-2xl font-bold md:text-3xl text-balance">
          {title}
        </h2>
        <p
          className={`mt-4 text-lg leading-relaxed ${
            variant === "default" ? "text-muted-foreground" : "opacity-90"
          }`}
        >
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            variant={variant === "primary" ? "secondary" : "default"}
            className="gap-2"
            asChild
          >
            <Link href={primaryAction.href}>
              {primaryAction.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          {secondaryAction && (
            <Button
              size="lg"
              variant={variant === "default" ? "outline" : "ghost"}
              className={variant !== "default" ? "border-current" : ""}
              asChild
            >
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
