import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";

export function InquiryForm() {
  const [isCommitted, setIsCommitted] = useState(false);
  const [hash, setHash] = useState("");
  const createInquiry = useCreateInquiry();

  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      contact: "",
      context: "",
    },
  });

  const onSubmit = async (data: InsertInquiry) => {
    try {
      await createInquiry.mutateAsync(data);
      // Generate a mock hash for aesthetic confirmation
      setHash(Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase());
      setIsCommitted(true);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="w-full max-w-2xl bg-[hsl(var(--sys-surface))] border border-[hsl(var(--sys-border))] p-8 md:p-12 relative overflow-hidden">
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-white/30" />
      <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-white/30" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-white/30" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-white/30" />

      <div className="font-mono text-xs text-white/40 uppercase tracking-widest border-b border-[hsl(var(--sys-border))] pb-4 mb-8 flex justify-between">
        <span>Channel::Secure</span>
        <span>STATUS: {isCommitted ? "LOCKED" : "AWAITING_INPUT"}</span>
      </div>

      <AnimatePresence mode="wait">
        {!isCommitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8"
          >
            <div className="space-y-2">
              <label className="font-mono text-xs text-[hsl(var(--sys-muted))] block uppercase tracking-wider">
                Identity.Name
              </label>
              <input
                {...form.register("name")}
                className="w-full bg-transparent border-b border-[hsl(var(--sys-border))] py-3 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/10 font-mono text-sm"
                placeholder="Enter designation"
                autoComplete="off"
              />
              {form.formState.errors.name && (
                <span className="font-mono text-xs text-red-500 mt-1 block">
                  ERR: {form.formState.errors.name.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs text-[hsl(var(--sys-muted))] block uppercase tracking-wider">
                Identity.Contact
              </label>
              <input
                {...form.register("contact")}
                className="w-full bg-transparent border-b border-[hsl(var(--sys-border))] py-3 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/10 font-mono text-sm"
                placeholder="Email or secure identifier"
                autoComplete="off"
              />
              {form.formState.errors.contact && (
                <span className="font-mono text-xs text-red-500 mt-1 block">
                  ERR: {form.formState.errors.contact.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs text-[hsl(var(--sys-muted))] block uppercase tracking-wider">
                System.Context
              </label>
              <textarea
                {...form.register("context")}
                className="w-full bg-transparent border-b border-[hsl(var(--sys-border))] py-3 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/10 font-mono text-sm min-h-[120px] resize-none"
                placeholder="Describe the architectural or quantitative constraints..."
              />
              {form.formState.errors.context && (
                <span className="font-mono text-xs text-red-500 mt-1 block">
                  ERR: {form.formState.errors.context.message}
                </span>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={createInquiry.isPending}
                className="w-full md:w-auto bg-white text-black font-mono text-sm px-8 py-4 uppercase tracking-widest hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {createInquiry.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Synchronizing...</span>
                  </>
                ) : (
                  <span>Commit Intent</span>
                )}
              </button>
            </div>
            
            {createInquiry.isError && (
              <div className="p-4 bg-red-950/20 border border-red-900/50 font-mono text-xs text-red-400">
                [FAULT] {createInquiry.error.message}
              </div>
            )}
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="w-16 h-16 border border-white flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-white" />
            </div>
            <h3 className="font-mono text-xl tracking-tight text-white uppercase">
              Channel Established
            </h3>
            <div className="space-y-2 font-mono text-xs text-[hsl(var(--sys-muted))] bg-black/50 p-4 border border-[hsl(var(--sys-border))] inline-block text-left">
              <p>SYS_ACK_HASH: {hash}</p>
              <p>STATUS: AWAITING_ASYNC_RESPONSE</p>
              <p>LATENCY: DETERMINISTIC</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
