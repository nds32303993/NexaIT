"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/toast";

const formSchema = z.object({
  name: z.string().min(2, "Name should be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message should be at least 10 characters")
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [status, setStatus] = useState<string>("");
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (values: FormValues) => {
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      if (!response.ok) {
        setStatus("Something went wrong. Please try again.");
        showToast({
          type: "error",
          title: "Submission failed",
          description: "Please retry in a moment."
        });
        return;
      }
      setStatus("Thanks! We received your message.");
      showToast({
        type: "success",
        title: "Message sent",
        description: "Our team will contact you within 24 hours."
      });
      reset();
    } catch {
      setStatus("Network error. Please try again.");
      showToast({
        type: "error",
        title: "Network issue",
        description: "Check your connection and try again."
      });
    }
  };

  return (
    <div className="space-y-10 pb-8">
      <SectionHeading
        title="Contact Us"
        subtitle="Share your idea, and our team will get back within 24 hours."
      />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard className="glass-reflection mx-auto max-w-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm text-white/80">
                Name
              </label>
              <Input id="name" placeholder="Your full name" {...register("name")} />
              {errors.name ? <p className="text-sm text-red-300">{errors.name.message}</p> : null}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-white/80">
                Email
              </label>
              <Input id="email" placeholder="you@example.com" {...register("email")} />
              {errors.email ? (
                <p className="text-sm text-red-300">{errors.email.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm text-white/80">
                Message
              </label>
              <Textarea id="message" placeholder="Tell us about your project..." {...register("message")} />
              {errors.message ? (
                <p className="text-sm text-red-300">{errors.message.message}</p>
              ) : null}
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
            {status ? <p className="text-sm text-cyan-200">{status}</p> : null}
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
}
