import { ReactNode } from "react";
import { motion } from "framer-motion";

export function BlueprintLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-[hsl(var(--sys-base))] overflow-x-hidden selection:bg-white selection:text-black">
      {/* Structural Noise */}
      <div className="noise-bg" />
      
      {/* Background Grids */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 grid-bg-dense opacity-20" />
      </div>

      {/* Crosshairs & Registration Marks */}
      <div className="fixed top-8 left-8 w-4 h-4 border-l border-t border-[hsl(var(--sys-muted))] opacity-50 z-0 pointer-events-none" />
      <div className="fixed top-8 right-8 w-4 h-4 border-r border-t border-[hsl(var(--sys-muted))] opacity-50 z-0 pointer-events-none" />
      <div className="fixed bottom-8 left-8 w-4 h-4 border-l border-b border-[hsl(var(--sys-muted))] opacity-50 z-0 pointer-events-none" />
      <div className="fixed bottom-8 right-8 w-4 h-4 border-r border-b border-[hsl(var(--sys-muted))] opacity-50 z-0 pointer-events-none" />

      {/* Main Content constraints */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {children}
      </main>
    </div>
  );
}

export function Section({ 
  id, 
  title, 
  index, 
  children 
}: { 
  id: string; 
  title: string; 
  index: string; 
  children: ReactNode 
}) {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-32 md:py-48 border-t border-[hsl(var(--sys-border))] relative"
    >
      <div className="absolute top-0 left-0 w-px h-16 bg-white/20" />
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="sticky top-24 font-mono text-sm tracking-widest text-[hsl(var(--sys-muted))] uppercase flex flex-col gap-4">
            <span className="text-white">[{index}]</span>
            <span className="hidden md:inline-block w-8 h-px bg-[hsl(var(--sys-border))]" />
            <h2>{title}</h2>
          </div>
        </div>
        <div className="md:col-span-8 lg:col-span-9">
          {children}
        </div>
      </div>
    </motion.section>
  );
}
