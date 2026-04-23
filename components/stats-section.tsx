import { stats } from "@/lib/data";

export function StatsSection() {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="group rounded-xl bg-card p-6 text-center shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
        >
          <p className="font-serif text-3xl font-bold text-primary md:text-4xl">
            {stat.value}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
