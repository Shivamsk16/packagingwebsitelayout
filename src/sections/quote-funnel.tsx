"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Button } from "@/components/ui/button";
import { sectionBg } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company is required"),
  packagingType: z.string().min(1, "Select packaging type"),
  quantity: z.string().min(1, "Select quantity"),
  budget: z.string().min(1, "Select budget"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

type QuoteForm = z.infer<typeof quoteSchema>;

const steps = [
  { fields: ["name", "company"] as const, title: "About you" },
  { fields: ["packagingType", "quantity", "budget"] as const, title: "Project" },
  { fields: ["email", "phone", "notes"] as const, title: "Contact" },
];

export function QuoteFunnelSection() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<QuoteForm>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      company: "",
      packagingType: "",
      quantity: "",
      budget: "",
      email: "",
      phone: "",
      notes: "",
    },
  });

  const progress = ((step + 1) / steps.length) * 100;

  async function onNext() {
    const fields = steps[step].fields;
    const valid = await form.trigger(fields);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function onSubmit(data: QuoteForm) {
    console.info("Quote submitted", data);
    setSubmitted(true);
  }

  return (
    <section id="quote" className={`${sectionBg.quote} section-padding`}>
      <div className="mx-auto max-w-[720px] px-6">
        <ScrollReveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Start your project
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight">
            Get custom packaging quote in under 60 seconds
          </h2>
        </ScrollReveal>

        <div className="mt-10 h-1 overflow-hidden rounded-full bg-background/20">
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="mt-12 rounded-[var(--radius-card)] border border-white/20 bg-white/10 p-6 backdrop-blur-xl sm:p-10">
          {submitted ? (
            <div className="py-12 text-center">
              <p className="font-display text-2xl font-bold">Quote request received</p>
              <p className="mt-3 text-background/70">
                Our team will respond within 48 hours with pricing and next steps.
              </p>
            </div>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <p className="text-sm text-background/60">
                Step {step + 1} of {steps.length} — {steps[step].title}
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  className="mt-6 grid gap-4"
                >
                  {step === 0 && (
                    <>
                      <Field label="Full name" error={form.formState.errors.name?.message}>
                        <input
                          {...form.register("name")}
                          className={inputClass}
                          placeholder="Jane Smith"
                        />
                      </Field>
                      <Field
                        label="Company"
                        error={form.formState.errors.company?.message}
                      >
                        <input
                          {...form.register("company")}
                          className={inputClass}
                          placeholder="Your Brand Co."
                        />
                      </Field>
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <Field
                        label="Packaging type"
                        error={form.formState.errors.packagingType?.message}
                      >
                        <select {...form.register("packagingType")} className={inputClass}>
                          <option value="">Select type</option>
                          <option value="box">Custom Box</option>
                          <option value="pouch">Pouch</option>
                          <option value="bag">Paper Bag</option>
                          <option value="luxury">Luxury Rigid</option>
                        </select>
                      </Field>
                      <Field
                        label="Quantity"
                        error={form.formState.errors.quantity?.message}
                      >
                        <select {...form.register("quantity")} className={inputClass}>
                          <option value="">Select quantity</option>
                          <option value="250">250</option>
                          <option value="1000">1,000</option>
                          <option value="5000">5,000</option>
                          <option value="10000">10,000+</option>
                        </select>
                      </Field>
                      <Field label="Budget" error={form.formState.errors.budget?.message}>
                        <select {...form.register("budget")} className={inputClass}>
                          <option value="">Select range</option>
                          <option value="5k">Under $5k</option>
                          <option value="15k">$5k – $15k</option>
                          <option value="50k">$15k – $50k</option>
                          <option value="50k+">$50k+</option>
                        </select>
                      </Field>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <Field label="Email" error={form.formState.errors.email?.message}>
                        <input
                          {...form.register("email")}
                          type="email"
                          className={inputClass}
                          placeholder="you@brand.com"
                        />
                      </Field>
                      <Field label="Phone (optional)">
                        <input
                          {...form.register("phone")}
                          className={inputClass}
                          placeholder="+1 ..."
                        />
                      </Field>
                      <Field label="Project notes">
                        <textarea
                          {...form.register("notes")}
                          rows={4}
                          className={cn(inputClass, "resize-none")}
                          placeholder="Sizes, finishes, timeline..."
                        />
                      </Field>
                      <Field label="Artwork upload">
                        <input
                          type="file"
                          className="w-full text-sm text-background/70 file:mr-4 file:rounded-full file:border-0 file:bg-accent file:px-4 file:py-2 file:text-sm file:font-semibold file:text-accent-foreground"
                        />
                      </Field>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex justify-between gap-4">
                <Button
                  type="button"
                  variant="ghost"
                  className="text-background hover:bg-background/10"
                  disabled={step === 0}
                  onClick={() => setStep((s) => s - 1)}
                >
                  Back
                </Button>
                {step < steps.length - 1 ? (
                  <Button type="button" onClick={onNext}>
                    Continue
                  </Button>
                ) : (
                  <Button type="submit">Submit quote request</Button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "h-12 w-full rounded-[var(--radius-form)] border border-background/20 bg-background/10 px-4 text-sm text-background placeholder:text-background/40 outline-none focus-visible:ring-2 focus-visible:ring-accent";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </label>
  );
}
