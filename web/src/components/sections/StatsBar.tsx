
"use client";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";

const STATS = [
  { value: 80, suffix: "+", label: "Projects Delivered", sub: "End-to-end AI systems" },
  { value: 40, suffix: "+", label: "Enterprise Clients", sub: "Global companies" },
  { value: 98, suffix: "%", label: "Client Satisfaction", sub: "5-star rated" },
  { value: 24, suffix: "/7", label: "AI-Powered Support", sub: "Always available" },
];

export function StatsBar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section ref={ref} className="py-16 bg-[#0A0A1B]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-white mb-1">
                {inView && (
                  <>{s.value > 90 ? <CountUp end={s.value} duration={2} delay={i * 0.2} /> : <CountUp end={s.value} duration={2.5} delay={i * 0.2} />}{s.suffix}</>
                )}
                {!inView && <span className="opacity-0">0</span>}
              </div>
              <div className="text-sm font-semibold text-gray-300 mb-0.5">{s.label}</div>
              <div className="text-xs text-gray-600">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
