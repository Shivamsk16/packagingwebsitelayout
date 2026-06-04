"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { sectionBg } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const steps = ["Type", "Material", "Finish", "Quantity"] as const;

const options = {
  type: [
    { id: "box", label: "Custom Box", base: 2.4 },
    { id: "pouch", label: "Pouch", base: 1.8 },
    { id: "bag", label: "Paper Bag", base: 1.2 },
    { id: "luxury", label: "Luxury Rigid", base: 4.2 },
  ],
  material: [
    { id: "kraft", label: "Kraft Board", mult: 1 },
    { id: "white", label: "White SBS", mult: 1.15 },
    { id: "rigid", label: "Rigid Board", mult: 1.85 },
  ],
  finish: [
    { id: "matte", label: "Soft Touch Matte", mult: 1.1 },
    { id: "gloss", label: "High Gloss", mult: 1.05 },
    { id: "foil", label: "Gold Foil", mult: 1.35 },
    { id: "emboss", label: "Emboss + Deboss", mult: 1.45 },
  ],
  quantity: [
    { id: "250", label: "250 units", mult: 1.4 },
    { id: "1000", label: "1,000 units", mult: 1 },
    { id: "5000", label: "5,000 units", mult: 0.72 },
    { id: "10000", label: "10,000+ units", mult: 0.58 },
  ],
};

type Selections = {
  type: string;
  material: string;
  finish: string;
  quantity: string;
};

export function ConfiguratorSection() {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<Selections>({
    type: "box",
    material: "kraft",
    finish: "matte",
    quantity: "1000",
  });

  const estimate = useMemo(() => {
    const type = options.type.find((t) => t.id === selections.type)!;
    const material = options.material.find((m) => m.id === selections.material)!;
    const finish = options.finish.find((f) => f.id === selections.finish)!;
    const qty = options.quantity.find((q) => q.id === selections.quantity)!;
    const perUnit =
      type.base * material.mult * finish.mult * qty.mult;
    const units = parseInt(selections.quantity, 10) || 1000;
    return Math.round(perUnit * units);
  }, [selections]);

  const stepKey = steps[step];
  const currentOptions =
    stepKey === "Type"
      ? options.type
      : stepKey === "Material"
        ? options.material
        : stepKey === "Finish"
          ? options.finish
          : options.quantity;

  const selectionKey =
    stepKey === "Type"
      ? "type"
      : stepKey === "Material"
        ? "material"
        : stepKey === "Finish"
          ? "finish"
          : "quantity";

  return (
    <section id="configurator" className={`${sectionBg.white} section-padding`}>
      <div className="mx-auto max-w-[1400px] px-6">
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Build your packaging
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight">
            Interactive packaging configurator
          </h2>
          <p className="mt-4 text-muted-foreground">
            Configure format, materials, and finishes — see estimated investment
            update live. A major conversion tool for serious buyers.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="glass-white rounded-[var(--radius-card)] p-6 sm:p-8">
            <div className="mb-8 flex gap-2">
              {steps.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(i)}
                  className={cn(
                    "flex-1 rounded-full py-2 text-xs font-medium transition-colors sm:text-sm",
                    i === step
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {i + 1}. {s}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={stepKey}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid gap-3 sm:grid-cols-2"
              >
                {currentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setSelections((prev) => ({
                        ...prev,
                        [selectionKey]: opt.id,
                      }))
                    }
                    className={cn(
                      "rounded-[var(--radius-form)] border px-5 py-4 text-left transition-all",
                      selections[selectionKey] === opt.id
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-foreground/30"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between gap-4">
              <Button
                variant="ghost"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Back
              </Button>
              {step < steps.length - 1 ? (
                <Button onClick={() => setStep((s) => s + 1)}>Continue</Button>
              ) : (
                <Button onClick={() => (window.location.href = "#quote")}>
                  Request exact quote
                </Button>
              )}
            </div>
          </div>

          <div className="glass-white flex flex-col justify-between rounded-[var(--radius-card)] p-8">
            <div>
              <p className="text-sm text-muted-foreground">Live preview</p>
              <div className="mt-6 flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-muted to-background border border-border">
                <div className="text-center">
                  <div className="mx-auto h-32 w-32 rounded-2xl border-2 border-dashed border-accent/50 bg-accent/5" />
                  <p className="mt-4 font-display text-lg font-semibold capitalize">
                    {selections.type.replace("-", " ")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selections.material} · {selections.finish}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t border-border pt-6">
              <p className="text-sm text-muted-foreground">Estimated total</p>
              <motion.p
                key={estimate}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-4xl font-bold"
              >
                ${estimate.toLocaleString()}
              </motion.p>
              <p className="mt-1 text-xs text-muted-foreground">
                Indicative pricing · final quote within 48 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
