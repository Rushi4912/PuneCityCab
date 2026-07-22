import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stats } from "@/lib/data/site";

export function StatsSection() {
  return (
    <section
      className="py-16 md:py-20 bg-[#FBBF24]"
      aria-label="Company statistics"
    >
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-none mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm font-medium text-[#92400E]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
