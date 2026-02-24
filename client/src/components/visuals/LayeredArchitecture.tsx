import { motion } from "framer-motion";

export function LayeredArchitecture() {
  const layers = [
    { name: "L4 // INTERFACE", delay: 0.6 },
    { name: "L3 // ROUTING", delay: 0.4 },
    { name: "L2 // COMPUTE", delay: 0.2 },
    { name: "L1 // PERSISTENCE", delay: 0.0 },
  ];

  return (
    <div className="relative w-full h-[500px] flex flex-col items-center justify-center gap-8 perspective-[1000px]">
      {layers.map((layer, i) => (
        <motion.div
          key={layer.name}
          initial={{ opacity: 0, y: 50, rotateX: 60, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 60, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, delay: layer.delay, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md h-32 border border-[hsl(var(--sys-border))] bg-[hsl(var(--sys-surface))]/80 backdrop-blur-sm -mt-20 group hover:border-white/30 transition-colors"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
          <div className="absolute -left-24 top-1/2 -translate-y-1/2 font-mono text-xs text-[hsl(var(--sys-muted))] tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0">
            {layer.name}
          </div>
          
          {/* Internal structure indicator */}
          <div className="absolute inset-4 border border-[hsl(var(--sys-border))]/50 grid grid-cols-4 grid-rows-2 gap-px p-px bg-[hsl(var(--sys-border))]/50">
             {Array.from({length: 8}).map((_, j) => (
               <div key={j} className="bg-[hsl(var(--sys-surface))] w-full h-full relative overflow-hidden">
                 <motion.div 
                   className="absolute inset-0 bg-white/5"
                   animate={{ opacity: [0, 1, 0] }}
                   transition={{ duration: 2, repeat: Infinity, delay: (i * 0.5) + (j * 0.2) }}
                 />
               </div>
             ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
