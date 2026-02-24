import { motion } from "framer-motion";

export function QuantSignal() {
  return (
    <div className="relative w-full h-[400px] border border-[hsl(var(--sys-border))] bg-[hsl(var(--sys-surface))] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 grid-bg-dense opacity-30" />
      
      {/* Mathematical Signal Visual */}
      <svg className="absolute w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 400">
        <defs>
          <linearGradient id="signalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="hsla(0,0%,100%,0)" />
            <stop offset="50%" stopColor="hsla(0,0%,100%,0.8)" />
            <stop offset="100%" stopColor="hsla(0,0%,100%,0)" />
          </linearGradient>
        </defs>

        {/* Baseline */}
        <line x1="0" y1="200" x2="1000" y2="200" stroke="hsl(var(--sys-border))" strokeWidth="1" strokeDasharray="4 4" />
        
        {/* Converging Signals */}
        <motion.path
          d="M0,200 C300,350 700,50 1000,200"
          stroke="url(#signalGrad)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
        <motion.path
          d="M0,200 C400,100 600,300 1000,200"
          stroke="url(#signalGrad)"
          strokeWidth="1"
          fill="none"
          opacity="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.5 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
        />
        <motion.path
          d="M0,200 C200,250 800,150 1000,200"
          stroke="url(#signalGrad)"
          strokeWidth="0.5"
          fill="none"
          opacity="0.3"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.3 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.4 }}
        />
      </svg>
      
      {/* Telemetry overlay */}
      <div className="absolute top-4 right-4 font-mono text-[10px] text-[hsl(var(--sys-muted))] text-right space-y-1">
        <p>VAR_STATE: STABLE</p>
        <p>ENTROPY: -4.2dB</p>
        <p>CONFIDENCE: 0.992</p>
      </div>
      <div className="absolute bottom-4 left-4 font-mono text-[10px] text-[hsl(var(--sys-muted))] space-y-1">
        <p>T_OFFSET: 0ms</p>
        <p>CONVERGENCE_LOCUS: LOCAL</p>
      </div>
    </div>
  );
}
