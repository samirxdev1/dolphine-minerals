"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

type FormState = "idle" | "submitting" | "success";

const initialFields = {
  name: "",
  company: "",
  phone: "",
  email: "",
  product: "",
  quantity: "",
  message: "",
};

const inputClass =
  "w-full rounded-[8px] border border-[var(--color-border)] bg-[var(--color-white)] px-4 py-2.5 text-[var(--color-text)] text-[16px] placeholder:text-[var(--color-muted)] transition-colors duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, required, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-heading font-medium text-[var(--color-text)] text-[14px]"
      >
        {label}
        {required && (
          <span aria-hidden className="ml-1 text-[var(--color-accent)]">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({ className }: { className?: string }) {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<Partial<typeof initialFields>>({});
  const [formState, setFormState] = useState<FormState>("idle");

  function set(key: keyof typeof initialFields) {
    return (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setFields((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
    };
  }

  function validate() {
    const required: (keyof typeof initialFields)[] = [
      "name",
      "company",
      "email",
      "message",
    ];
    const next: Partial<typeof initialFields> = {};
    for (const k of required) {
      if (!fields[k].trim()) next[k] = "This field is required.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setFormState("submitting");
    // PLACEHOLDER: replace with real form submission logic
    await new Promise((r) => setTimeout(r, 1200));
    setFormState("success");
  }

  if (formState === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-4 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center",
          className
        )}
      >
        <CheckCircle
          size={48}
          className="text-[var(--color-accent)]"
          aria-hidden
        />
        <h3 className="font-heading font-bold text-[var(--color-primary)] text-[24px]">
          Enquiry received
        </h3>
        <p className="max-w-[45ch] text-[var(--color-muted)] text-[16px] leading-[1.6]">
          Thank you for getting in touch. A member of our team will respond
          within one business day. {/* PLACEHOLDER */}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("flex flex-col gap-5", className)}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required error={errors.name}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            required
            value={fields.name}
            onChange={set("name")}
            className={inputClass}
            placeholder="Jane Smith"
          />
        </Field>

        <Field id="company" label="Company" required error={errors.company}>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            required
            value={fields.company}
            onChange={set("company")}
            className={inputClass}
            placeholder="Acme Industries"
          />
        </Field>

        <Field id="phone" label="Phone number" error={errors.phone}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={set("phone")}
            className={inputClass}
            placeholder="+00 000 000 0000"
          />
        </Field>

        <Field id="email" label="Email address" required error={errors.email}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={set("email")}
            className={inputClass}
            placeholder="jane@company.com"
          />
        </Field>

        <Field id="product" label="Product of interest" error={errors.product}>
          <select
            id="product"
            value={fields.product}
            onChange={set("product")}
            className={cn(inputClass, "cursor-pointer")}
          >
            <option value="">Select a product…</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
            <option value="other">Other / not sure</option>
          </select>
        </Field>

        <Field id="quantity" label="Estimated quantity" error={errors.quantity}>
          <input
            id="quantity"
            type="text"
            value={fields.quantity}
            onChange={set("quantity")}
            className={inputClass}
            placeholder="e.g. 20 tonnes/month" // PLACEHOLDER
          />
        </Field>
      </div>

      <Field id="message" label="Message" required error={errors.message}>
        <textarea
          id="message"
          required
          rows={5}
          value={fields.message}
          onChange={set("message")}
          className={cn(inputClass, "min-h-[120px] resize-y")}
          placeholder="Please describe your requirements, including grade, application and delivery location…" // PLACEHOLDER
        />
      </Field>

      <div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={formState === "submitting"}
        >
          {formState === "submitting" ? "Sending…" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
