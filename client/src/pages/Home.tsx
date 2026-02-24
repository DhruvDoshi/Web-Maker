import { motion } from "framer-motion";
import { BlueprintLayout, Section } from "@/components/layout/Blueprint";
import { SystemConstruct } from "@/components/ui/Construct";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { QuantSignal } from "@/components/visuals/QuantSignal";
import { LayeredArchitecture } from "@/components/visuals/LayeredArchitecture";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const coreSystems = [
    {
      id: "SYS.01",
      title: "Intelligence as Infrastructure",
      description: "We do not bolt AI onto existing products. We design systems where intelligence is the substrate. Language models operate as routing layers, reasoning engines, and autonomous control planes, rather than simple chat interfaces.",
      constraints: [
        "Models must fail deterministically.",
        "Latency bounds strictly enforced.",
        "Separation of reasoning and execution."
      ]
    },
    {
      id: "SYS.02",
      title: "Quantitative Decision Engines",
      description: "Financial-grade probabilistic systems applied to enterprise problems. We build engines that digest high-velocity streams, calculate risk surfaces in real-time, and act autonomously within defined mathematical bounds.",
      constraints: [
        "Time-series integrity guarantees.",
        "Calculated entropy reduction.",
        "Backtesting parity with production."
      ]
    },
    {
      id: "SYS.03",
      title: "Architecture as Constraint",
      description: "Scale is not achieved through provisioning; it is achieved through architectural constraints. We build event-driven, eventually-consistent, highly-available topologies that refuse to bend under load.",
      constraints: [
        "State mutation is immutable and append-only.",
        "Zero single-points-of-contention.",
        "Observability is a first-class citizen."
      ]
    }
  ];

  const processes = [
    { state: "STATE_01", label: "Architectural Audit", desc: "Diagnostic mapping of current topologies. Identification of structural fragility and intelligence opportunities." },
    { state: "STATE_02", label: "System Design", desc: "Blueprint formulation. Mathematical and architectural proofs defining the intended end-state." },
    { state: "STATE_03", label: "Implementation", desc: "Precision engineering. Moving from theoretical constructs to production-hardened infrastructure." },
    { state: "STATE_04", label: "Stabilization", desc: "Telemetry monitoring, latency optimization, and strict entropy collapse." }
  ];

  return (
    <BlueprintLayout>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="font-mono text-xs md:text-sm text-[hsl(var(--sys-muted))] tracking-widest uppercase mb-8 flex items-center gap-4">
            <span className="w-2 h-2 bg-white" />
            System Initialized
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tighter leading-[1.1] mb-8 text-balance"
          >
            Architecture, Intelligence, and Quantitative Systems.
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-[hsl(var(--sys-muted))] max-w-2xl leading-relaxed mb-16"
          >
            We build for production, not demos. Founder-led engineering focusing on deep technical infrastructure where failure is not an option and scale is a baseline constraint.
          </motion.p>

          <motion.div variants={itemVariants}>
            <a href="#engagement" className="inline-flex items-center gap-4 font-mono text-sm tracking-widest uppercase hover:text-white text-[hsl(var(--sys-muted))] transition-colors group">
              <span className="w-12 h-px bg-[hsl(var(--sys-border))] group-hover:w-16 group-hover:bg-white transition-all duration-300" />
              Open a Channel
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* CORE SYSTEMS */}
      <Section id="systems" index="01" title="Core Constructs">
        <div className="flex flex-col">
          {coreSystems.map((sys) => (
            <SystemConstruct key={sys.id} {...sys} />
          ))}
        </div>
      </Section>

      {/* QUANT & AI */}
      <Section id="quant" index="02" title="Signal Convergence">
        <div className="space-y-8">
          <p className="text-xl md:text-2xl font-medium tracking-tight max-w-2xl text-balance">
            Mathematical UI metaphors. Models converging, noise collapsing into structure. Predictive systems that are computationally honest.
          </p>
          <QuantSignal />
        </div>
      </Section>

      {/* ARCHITECTURE */}
      <Section id="architecture" index="03" title="Structural Scale">
        <div className="space-y-12">
          <p className="text-[hsl(var(--sys-muted))] max-w-2xl leading-relaxed text-lg">
            Layered systems and interlocking planes. Stacked environments compressing under load, with lower levels persisting flawlessly as abstraction grows.
          </p>
          <LayeredArchitecture />
        </div>
      </Section>

      {/* PROCESS */}
      <Section id="process" index="04" title="State Transitions">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {processes.map((proc, idx) => (
            <div key={idx} className="relative group pl-6 md:pl-8 border-l border-[hsl(var(--sys-border))] hover:border-white/50 transition-colors duration-500">
              <div className="absolute top-0 -left-1.5 w-3 h-3 bg-[hsl(var(--sys-base))] border border-[hsl(var(--sys-border))] group-hover:border-white group-hover:bg-white transition-colors duration-500" />
              <div className="font-mono text-xs text-[hsl(var(--sys-muted))] tracking-widest mb-3">
                {proc.state}
              </div>
              <h3 className="text-lg font-medium mb-2">{proc.label}</h3>
              <p className="text-[hsl(var(--sys-muted))] text-sm leading-relaxed">
                {proc.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* FILTER */}
      <Section id="filter" index="05" title="Signal vs Noise">
        <div className="bg-[hsl(var(--sys-surface))] border-l-4 border-white p-8 md:p-12 max-w-3xl">
          <h2 className="font-mono text-xl md:text-2xl uppercase tracking-tighter mb-6">
            We Do Not Build Toys.
          </h2>
          <div className="space-y-6 text-[hsl(var(--sys-muted))] text-base md:text-lg leading-relaxed">
            <p>
              We explicitly repel entities seeking "quick AI demos" to appease investors. Our focus is strictly on production-grade infrastructure, quantitative rigor, and architectures meant to survive the next decade.
            </p>
            <p className="text-white font-mono text-sm uppercase tracking-widest pt-4">
              If your horizon is less than 5 years, we are not your partners.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section id="engagement" index="06" title="Commit Intent">
        <InquiryForm />
      </Section>
      
      {/* FOOTER */}
      <footer className="py-12 border-t border-[hsl(var(--sys-border))] flex flex-col md:flex-row justify-between items-center gap-6 font-mono text-xs text-[hsl(var(--sys-muted))] uppercase tracking-widest">
        <div>SYS.END_OF_FILE</div>
        <div>OPERATING AT PEAK EFFICIENCY</div>
        <div>v1.0.0-PROD</div>
      </footer>
    </BlueprintLayout>
  );
}
