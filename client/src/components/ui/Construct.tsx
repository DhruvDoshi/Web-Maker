import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ConstructProps {
  id: string;
  title: string;
  description: string;
  constraints: string[];
}

export function SystemConstruct({ id, title, description, constraints }: ConstructProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group border-b border-[hsl(var(--sys-border))] last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-6 flex items-start md:items-center justify-between transition-colors hover:bg-[hsl(var(--sys-surface))] px-4 -mx-4"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 w-full">
          <span className="font-mono text-xs text-[hsl(var(--sys-muted))] shrink-0 w-12">
            {id}
          </span>
          <h3 className="text-lg md:text-xl font-medium tracking-tight group-hover:text-white transition-colors duration-300">
            {title}
          </h3>
        </div>
        <div className="shrink-0 ml-4 font-mono text-[hsl(var(--sys-muted))] text-sm">
          {isOpen ? "[-]" : "[+]"}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden px-4 -mx-4"
          >
            <div className="pb-8 pt-2 grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="text-[hsl(var(--sys-muted))] text-sm md:text-base leading-relaxed">
                {description}
              </div>
              <div className="bg-[hsl(var(--sys-surface))] p-6 border border-[hsl(var(--sys-border))]">
                <div className="font-mono text-xs text-white/40 mb-4 uppercase tracking-widest border-b border-[hsl(var(--sys-border))] pb-2">
                  System Constraints
                </div>
                <ul className="space-y-3 font-mono text-xs text-[hsl(var(--sys-muted))]">
                  {constraints.map((constraint, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-white/20">{(i + 1).toString().padStart(2, '0')}</span>
                      <span>{constraint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
