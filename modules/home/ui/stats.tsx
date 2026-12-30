import { CountUp } from "@/shared/ui/motion/count-up";
import { Container } from "@/shared/ui/container";

export function Stats({ items }: { items: { value: number; label: string }[] }) {
  return (
    <div className="border-b">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {items.map((stat) => (
            <div
              key={stat.label}
              className="group flex flex-col-reverse gap-2 border-r py-10 pl-6 last:border-r-0"
            >
              <dt className="label text-muted-foreground">{stat.label}</dt>
              <dd className="display text-7xl transition-colors group-hover:text-accent">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
