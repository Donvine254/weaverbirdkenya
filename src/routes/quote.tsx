import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Plus,
  X,
  Send,
  Eye,
  CircleHelp,
  CheckCircle2,
  RotateCcw,
  ClipboardList,
  ClipboardCheck,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Truck,
  PenTool,
  ArrowRight,
} from "lucide-react";
import EmailStatusDialog, { type EmailStatus } from "@/components/email-status";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { sendQuoteRequest } from "@/lib/quote-email.functions";
import { isValidEmail } from "@/lib/email-validation";

const GARMENT_TYPES = [
  "Dress",
  "Shirt",
  "Polo Shirt",
  "T-Shirt",
  "Shorts",
  "Trouser",
  "Skirt",
  "Blazer / Jacket",
  "Waistcoat / Vest",
  "Tracksuit",
  "Sportswear / Jersey",
  "Sweater",
  "Tunic / Scrubs",
  "Lab Coat",
  "Overall / Dust Coat",
  "Dungarees / Bib Overalls",
  "Apron",
  "PPE / Protective Wear",
  "Cap / Hat",
  "Gown / Robe",
  "Non-Woven Bag",
  "Other",
] as const;

const FABRIC_COLORS = [
  "White",
  "Black",
  "Blue",
  "Royal blue",
  "Navy blue",
  "Dark blue",
  "Brown",
  "Grey",
  "Green",
  "Dark green",
  "Red",
  "Maroon",
  "Yellow",
  "Orange",
  "Purple",
  "Pink",
  "Checked / checkered",
] as const;

const ORG_TYPES = [
  "School / College",
  "Corporate / Office",
  "Security firm",
  "Hospitality / Club",
  "Healthcare",
  "Factory / Industrial",
  "Retail / Shop",
  "Government / Public",
  "Other",
] as const;

const BRANDING_OPTS = [
  "Embroidery",
  "DTF Printing",
  "Screen Printing",
  "Heat Transfer",
  "Sublimation",
  "Woven Labels",
  "Printed Labels",
  "Badges / Patches",
  "No Branding",
] as const;

type GarmentRow = {
  id: string;
  type: string;
  otherDesc: string;
  qty: string;
  color: string;
  otherColor: string;
  notes: string;
};

type GarmentItem = {
  type: string;
  quantity: number;
  color?: string;
  notes?: string;
  description?: string;
};

type QuoteEmailData = {
  reference: string;
  orgName: string;
  orgType: string;
  contact: string;
  phone: string;
  email: string;
  website: string;
  startedAt: number;
  pobox?: string;
  town: string;
  neededBy?: string;
  garments: GarmentItem[];
  branding: string[];
  brandingDetails?: string;
  remarks?: string;
};

function makeRef(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `WB-QR-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

function getTomorrowDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote — Weaver Bird Kenya" },
      {
        name: "description",
        content:
          "Request a costed quotation for your organisation's uniforms and apparel. School, corporate, security, hospitality, healthcare & industrial.",
      },
      {
        name: "keywords",
        content:
          "uniform quote Kenya, school uniform quotation, corporate wear quote, bulk uniform order Kenya, custom uniform pricing, security uniform quote, hospitality uniform quote, garment manufacturing quotation, request uniform quote",
      },
      { property: "og:title", content: "Request a Quote — Weaverbird" },
      {
        property: "og:description",
        content: "Tell us what you're outfitting and we'll send back a costed quotation.",
      },
      { property: "og:url", content: "https://weaverbirdkenya.com/quote" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content:
          "https://res.cloudinary.com/dipkbpinx/image/upload/w_1200,h_630,c_fill,q_auto,f_jpg/v1788943972/weaverbird/mnpf4rlrru8sz3vzy6xl.jpg",
      },
      {
        name: "twitter:image",
        content:
          "https://res.cloudinary.com/dipkbpinx/image/upload/w_1200,h_630,c_fill,q_auto,f_jpg/v1788943972/weaverbird/mnpf4rlrru8sz3vzy6xl.jpg",
      },
    ],
    links: [{ rel: "canonical", href: "https://weaverbirdkenya.com/quote" }],
  }),
  component: QuotePage,
});

function QuotePage() {
  return (
    <div className="min-h-dvh bg-background font-sans" style={{ fontFamily: "var(--font-sans)" }}>
      <Header current="Quote" />
      <main id="main-content">
        <PageHero />
        <QuoteForm />
      </main>
      <Footer />
    </div>
  );
}

function PageHero() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url("https://res.cloudinary.com/dipkbpinx/image/upload/v1788328063/weaverbird/products/jysa5b1esbvuy5bfykvi.jpg")`,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.13 0.05 155 / 0.44), oklch(0.10 0.06 155 / 0.75))",
        }}
      />
      {/* faint gradient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, oklch(0.78 0.18 145 / 0.25), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-14 lg:py-16 text-center text-white animate-fade-in-up ">
        <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80">
          <ClipboardList className="h-4 w-4" style={{ color: "var(--accent-red)" }} />
          Custom Apparel Quote
        </div>
        <h1
          className="mt-4 text-4xl font-extrabold sm:text-5xl lg:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Request a <span style={{ color: "oklch(0.78 0.18 145)" }}>Quote</span>
        </h1>
        <p className="animate-fade-in mx-auto mt-5 max-w-2xl text-white/80">
          Tell us what you're outfitting and we'll send back a detailed, costed quotation tailored
          to your organisation — usually within one business day.
        </p>
        <div className="animate-fade-in mx-auto mt-8 hidden max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-white/75 md:flex">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" style={{ color: "var(--accent-red)" }} /> Response within 24
            hours
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" style={{ color: "var(--accent-red)" }} /> No obligation
          </span>
          <span className="inline-flex items-center gap-2">
            <Truck className="h-4 w-4" style={{ color: "var(--accent-red)" }} /> Nationwide delivery
          </span>
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const quoteRef = useMemo(() => makeRef(), []);
  const formStartedAt = useMemo(() => Date.now(), []);
  const [orgType, setOrgType] = useState<string>("");
  const [branding, setBranding] = useState<string[]>([]);
  const [rows, setRows] = useState<GarmentRow[]>([
    {
      id: crypto.randomUUID(),
      type: "",
      otherDesc: "",
      qty: "",
      color: "",
      otherColor: "",
      notes: "",
    },
  ]);
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle");
  const [emailMessage, setEmailMessage] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewData, setPreviewData] = useState<QuoteEmailData | null>(null);

  const [orgDone, setOrgDone] = useState(false);
  const [remarksDone, setRemarksDone] = useState(false);

  const syncFieldProgress = () => {
    const fd = formRef.current ? new FormData(formRef.current) : null;
    const v = (k: string) => ((fd?.get(k) as string | null) ?? "").trim() !== "";
    setOrgDone(!!fd && ["orgName", "contact", "phone", "email", "town"].every(v));
    setRemarksDone(!!fd && v("remarks"));
  };

  const completedSteps =
    (orgDone ? 1 : 0) +
    (orgType ? 1 : 0) +
    (rows.some((r) => r.type && r.qty) ? 1 : 0) +
    (branding.length ? 1 : 0) +
    (remarksDone ? 1 : 0);

  const handleReset = () => {
    formRef.current?.reset();
    setOrgType("");
    setBranding([]);
    setRows([
      {
        id: crypto.randomUUID(),
        type: "",
        otherDesc: "",
        qty: "",
        color: "",
        otherColor: "",
        notes: "",
      },
    ]);
    setOrgDone(false);
    setRemarksDone(false);
    setEmailStatus("idle");
    setEmailMessage("");
  };

  const toggleBranding = (b: string) => {
    setBranding((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  const updateRow = (id: string, patch: Partial<GarmentRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const addRow = () =>
    setRows((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type: "",
        otherDesc: "",
        qty: "",
        color: "",
        otherColor: "",
        notes: "",
      },
    ]);
  const removeRow = (id: string) =>
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));

  const collectQuoteData = (form: HTMLFormElement): QuoteEmailData => {
    const fd = new FormData(form);
    const g = (k: string) => (fd.get(k) as string | null)?.trim() ?? "";

    return {
      reference: quoteRef,
      orgName: g("orgName"),
      orgType,
      contact: g("contact"),
      phone: g("phone"),
      email: g("email"),
      website: g("website"),
      startedAt: formStartedAt,
      pobox: g("pobox") || undefined,
      town: g("town"),
      neededBy: g("neededBy") || undefined,
      garments: rows.map((row) => ({
        type: row.type,
        quantity: Number(row.qty),
        color: (row.color === "Other" ? row.otherColor : row.color).trim() || undefined,
        notes: row.notes.trim() || undefined,
        description: row.type === "Other" ? row.otherDesc.trim() : undefined,
      })),
      branding,
      brandingDetails: g("brandingDetails") || undefined,
      remarks: g("remarks") || undefined,
    };
  };

  const openPreview = () => {
    if (!formRef.current) return;
    setPreviewData(collectQuoteData(formRef.current));
    setPreviewOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!orgType || emailStatus === "loading") return;

    const data = collectQuoteData(e.currentTarget);

    // Show loading dialog immediately
    setEmailMessage("");
    setEmailStatus("loading");

    try {
      const result = await sendQuoteRequest({ data });

      if (result.success) {
        setEmailMessage(
          "Your quote request has been sent to our sales team. We'll review it and send you a detailed quotation, usually within one business day. Please check your email (including spam/junk folders) for our response.",
        );

        setEmailStatus("success");

        // Clear form data after successful submission
        formRef.current?.reset();
        setOrgType("");
        setBranding([]);
        setRows([
          {
            id: crypto.randomUUID(),
            type: "",
            otherDesc: "",
            qty: "",
            color: "",
            otherColor: "",
            notes: "",
          },
        ]);
        setOrgDone(false);
        setRemarksDone(false);
      }
    } catch (error) {
      console.error("Quote submission failed:", error);

      setEmailMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while submitting your request. Please try again.",
      );

      setEmailStatus("error");
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
        {/* ============ FORM COLUMN ============ */}
        <div>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            onInput={syncFieldProgress}
            className="overflow-hidden rounded-2xl border bg-card shadow-md"
          >
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {/* Accent top bar */}
            <div
              className="flex items-center justify-between px-6 py-4 sm:px-10"
              style={{ background: "var(--color-maroon)" }}
            >
              <p className="text-sm font-semibold text-white">Quote request form</p>
              <p className="font-mono text-xs tracking-widest text-white/70">{quoteRef}</p>
            </div>

            <div className="p-6 sm:p-10">
              {/* 01 Organisation */}
              <Fieldset num="01" title="Your organisation">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Organisation / Company name" required className="sm:col-span-2">
                    <input
                      name="orgName"
                      required
                      placeholder="e.g. XYZ Limited"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Contact person" required>
                    <input name="contact" required className={inputCls} />
                  </Field>
                  <div>
                    <label className="block" htmlFor="phone">
                      <span className={labelCls}>
                        Phone number <RequiredIndicator />
                      </span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      minLength={10}
                      maxLength={10}
                      pattern="0[0-9]{9}"
                      inputMode="numeric"
                      placeholder="07XX XXX XXX"
                      title="Enter 10 digits starting with 0. Do not include the +254 prefix."
                      onChange={(event) => {
                        const input = event.currentTarget;
                        input.setCustomValidity(
                          input.value && !/^0\d{9}$/.test(input.value)
                            ? "Enter 10 digits starting with 0. Do not include the +254 prefix."
                            : "",
                        );
                        input.checkValidity();
                      }}
                      className={inputCls}
                    />
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      Enter 10 digits starting with 0; do not include +254.
                    </p>
                  </div>
                  <Field label="Email address" required>
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      pattern="[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+"
                      title="Enter a valid email address, such as name@example.com."
                      onBlur={(event) => {
                        const email = event.currentTarget.value.trim();
                        if (email && !isValidEmail(email)) {
                          event.currentTarget.setCustomValidity(
                            "Enter a valid email address, such as name@example.com.",
                          );
                        } else {
                          event.currentTarget.setCustomValidity("");
                        }
                      }}
                      onChange={(event) => event.currentTarget.setCustomValidity("")}
                      className={inputCls}
                    />
                  </Field>
                  <Field label="P.O. Box">
                    <input name="pobox" className={inputCls} />
                  </Field>
                  <Field label="Town / delivery location" required>
                    <input name="town" required className={inputCls} />
                  </Field>
                  <Field label="Needed by">
                    <input
                      name="neededBy"
                      type="date"
                      min={getTomorrowDate()}
                      className={inputCls}
                    />
                  </Field>
                </div>
              </Fieldset>

              {/* 02 Org type */}
              <Fieldset num="02" title="What kind of organisation are you?" required>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {ORG_TYPES.map((o) => {
                    const active = orgType === o;
                    return (
                      <button
                        type="button"
                        key={o}
                        onClick={() => setOrgType(o)}
                        className={`rounded-md cursor-pointer border px-3 py-2.5 text-sm font-medium transition-all active:scale-95 ${
                          active
                            ? "border-transparent text-white shadow-md"
                            : "border-input bg-background hover:border-[var(--color-maroon)]/50 hover:bg-accent"
                        }`}
                        style={
                          active
                            ? {
                                background: "var(--color-maroon)",
                                boxShadow: "0 8px 20px -8px oklch(0.293 0.137 19.5 / 0.5)",
                              }
                            : {}
                        }
                        aria-pressed={active}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
                {!orgType && (
                  <p className="mt-2 text-xs text-muted-foreground">Please select one.</p>
                )}
              </Fieldset>

              {/* 03 Garments */}
              <Fieldset num="03" title="Garments needed">
                <div className="space-y-3">
                  <div className="divide-y divide-dotted divide-border">
                    {rows.map((r, idx) => (
                      <div key={r.id} className="py-4 first:pt-0 last:pb-0">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1.1fr)_100px_minmax(0,1fr)_minmax(0,1.2fr)_auto]">
                          <div>
                            <label className={labelCls} htmlFor={`garment-type-${idx}`}>
                              Garment type
                              <RequiredIndicator />
                            </label>
                            <select
                              id={`garment-type-${idx}`}
                              required
                              value={r.type}
                              onChange={(e) => updateRow(r.id, { type: e.target.value })}
                              className={inputCls}
                            >
                              <option value="" disabled>
                                Select…
                              </option>
                              {GARMENT_TYPES.map((g) => (
                                <option key={g} value={g}>
                                  {g}
                                </option>
                              ))}
                            </select>
                            {r.type === "Other" && (
                              <div className="mt-2">
                                <label className={labelCls} htmlFor={`garment-description-${idx}`}>
                                  Describe garment
                                  <RequiredIndicator />
                                </label>
                                <input
                                  id={`garment-description-${idx}`}
                                  required
                                  value={r.otherDesc}
                                  onChange={(e) => updateRow(r.id, { otherDesc: e.target.value })}
                                  placeholder="Describe the garment"
                                  className={inputCls}
                                />
                              </div>
                            )}
                          </div>
                          <div>
                            <label className={labelCls} htmlFor={`garment-qty-${idx}`}>
                              Quantity
                              <RequiredIndicator />
                            </label>
                            <input
                              id={`garment-qty-${idx}`}
                              required
                              type="number"
                              min={1}
                              value={r.qty}
                              onChange={(e) => updateRow(r.id, { qty: e.target.value })}
                              placeholder="e.g. 200"
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls} htmlFor={`garment-color-${idx}`}>
                              Color / pattern
                            </label>
                            <select
                              id={`garment-color-${idx}`}
                              value={r.color}
                              onChange={(e) => updateRow(r.id, { color: e.target.value })}
                              className={inputCls}
                            >
                              <option value="">Select (optional)</option>
                              {FABRIC_COLORS.map((color) => (
                                <option key={color} value={color}>
                                  {color}
                                </option>
                              ))}
                              <option value="Other">Other (specify)</option>
                            </select>
                            {r.color === "Other" && (
                              <div className="mt-2">
                                <label className={labelCls} htmlFor={`garment-color-other-${idx}`}>
                                  Specify color or pattern
                                  <RequiredIndicator />
                                </label>
                                <input
                                  id={`garment-color-other-${idx}`}
                                  required
                                  maxLength={80}
                                  value={r.otherColor}
                                  onChange={(e) => updateRow(r.id, { otherColor: e.target.value })}
                                  placeholder="Enter color or pattern"
                                  className={inputCls}
                                />
                              </div>
                            )}
                          </div>
                          <div>
                            <label className={labelCls} htmlFor={`garment-notes-${idx}`}>
                              Size / notes
                            </label>
                            <input
                              id={`garment-notes-${idx}`}
                              value={r.notes}
                              onChange={(e) => updateRow(r.id, { notes: e.target.value })}
                              placeholder="e.g. mixed sizes 4-14"
                              className={inputCls}
                            />
                          </div>
                          <div className="flex items-end justify-end">
                            <button
                              type="button"
                              onClick={() => removeRow(r.id)}
                              disabled={rows.length === 1}
                              aria-label={`Remove garment ${idx + 1}`}
                              className="grid cursor-pointer h-10 w-10 place-items-center rounded-md border border-input text-muted-foreground transition hover:border-destructive hover:text-destructive disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Fabric color influences pricing as material costs differ.
                  </p>
                  <button
                    type="button"
                    onClick={addRow}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-input px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:border-[var(--color-maroon)]/60 hover:bg-accent hover:text-foreground active:scale-95"
                  >
                    <Plus className="h-4 w-4" /> Add another garment
                  </button>
                </div>
              </Fieldset>

              {/* 04 Branding */}
              <Fieldset num="04" title="Branding & customisation">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {BRANDING_OPTS.map((b) => {
                    const active = branding.includes(b);
                    return (
                      <button
                        type="button"
                        key={b}
                        onClick={() => toggleBranding(b)}
                        className={`rounded-md cursor-pointer border px-3 py-2.5 text-sm font-medium transition-all active:scale-95 ${
                          active
                            ? "border-transparent text-white shadow-md"
                            : "border-input bg-background hover:border-[var(--color-maroon)]/50 hover:bg-accent"
                        }`}
                        style={
                          active
                            ? {
                                background: "var(--color-maroon)",
                                boxShadow: "0 8px 20px -8px oklch(0.293 0.137 19.5 / 0.5)",
                              }
                            : {}
                        }
                        aria-pressed={active}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4">
                  <label className={labelCls} htmlFor="brandingDetails">
                    Logo / colours / placement details
                  </label>
                  <textarea
                    id="brandingDetails"
                    name="brandingDetails"
                    rows={3}
                    placeholder="e.g. school crest on chest, navy and gold thread"
                    className={`${inputCls} min-h-24 py-2`}
                  />
                </div>
              </Fieldset>

              {/* 05 Remarks */}
              <Fieldset num="05" title="Anything else?" last>
                <label className={labelCls} htmlFor="remarks">
                  Remarks
                </label>
                <textarea
                  id="remarks"
                  name="remarks"
                  rows={3}
                  placeholder="e.g. sample required before bulk order, fabric preference, existing supplier reference"
                  className={`${inputCls} min-h-24 py-2`}
                />
              </Fieldset>

              {/* Footer */}
              <div className="mt-8 border-t border-dashed pt-6">
                <div className="flex flex-row items-center gap-2">
                  <button
                    type="reset"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[var(--color-maroon)] px-2.5 py-2 text-xs font-semibold text-[var(--color-maroon)] transition-all hover:bg-[var(--color-maroon)] hover:text-white active:scale-95 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm sm:flex-none"
                  >
                    <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={openPreview}
                    className="hidden cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--color-maroon)] px-5 py-3 text-sm font-semibold text-[var(--color-maroon)] transition-all hover:bg-[var(--color-maroon)] hover:text-white active:scale-95 md:inline-flex"
                  >
                    <Eye className="h-4 w-4" />
                    Preview Quote
                  </button>
                  <button
                    type="submit"
                    className="group inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--color-maroon)] px-3 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:bg-[var(--primary)] hover:shadow-lg active:scale-95 sm:px-5 sm:py-3 sm:text-sm"
                    style={{
                      boxShadow: "0 10px 25px -10px oklch(0.293 0.137 19.5 / 0.55)",
                    }}
                  >
                    <span className="sm:hidden">Submit</span>
                    <span className="hidden sm:inline">Submit Quote</span>
                    <ClipboardCheck className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
                <p className="mt-4 text-center text-xs text-muted-foreground sm:text-left">
                  We'll review your request and send a costed quotation, inclusive of 16% VAT.
                </p>
              </div>
            </div>
          </form>
          <EmailStatusDialog
            status={emailStatus}
            message={emailMessage}
            reference={quoteRef}
            onClose={() => {
              setEmailStatus("idle");
              setEmailMessage("");
            }}
          />
          <QuotePreviewDialog
            open={previewOpen}
            onOpenChange={setPreviewOpen}
            data={previewData}
            onSubmit={() => formRef.current?.requestSubmit()}
          />
        </div>

        {/* ============ SIDEBAR ============ */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {/* Progress */}
          <div className="overflow-hidden rounded-2xl border bg-card shadow-md">
            <div className="px-6 py-4" style={{ background: "var(--primary-darker)" }}>
              <p className="text-sm font-semibold text-white">Your progress</p>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-muted-foreground">
                  {completedSteps} of 5 sections started
                </span>
                <span style={{ color: "var(--color-maroon)" }}>
                  {Math.round((completedSteps / 5) * 100)}%
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(completedSteps / 5) * 100}%`,
                    background: "var(--color-maroon)",
                  }}
                />
              </div>
              <ul className="mt-5 space-y-3 text-sm">
                {[
                  { label: "Organisation details", done: orgDone },
                  { label: "Organisation type", done: !!orgType },
                  { label: "Garments & quantities", done: rows.some((r) => r.type && r.qty) },
                  { label: "Branding options", done: branding.length > 0 },
                  { label: "Final remarks (optional)", done: remarksDone },
                ].map((s, i) => (
                  <li key={s.label} className="flex items-center gap-3">
                    <span
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold"
                      style={
                        s.done
                          ? { background: "var(--color-maroon)", color: "white" }
                          : { background: "var(--muted)", color: "var(--muted-foreground)" }
                      }
                    >
                      {s.done ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <span
                      className={s.done ? "font-medium text-foreground" : "text-muted-foreground"}
                    >
                      {s.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* What happens next */}
          <div className="rounded-2xl border bg-card p-6 shadow-md">
            <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-display)" }}>
              What happens next?
            </h3>
            <ol className="mt-4 space-y-4">
              {[
                { icon: Send, text: "Your request lands in our sales inbox instantly." },
                { icon: PenTool, text: "Our team costs it out — fabric, branding & delivery." },
                { icon: CheckCircle2, text: "You receive a detailed quotation within 24 hours." },
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-md"
                    style={{
                      background: "oklch(0.293 0.137 19.5 / 0.1)",
                      color: "var(--color-maroon)",
                    }}
                  >
                    <step.icon className="h-4 w-4" />
                  </span>
                  <p className="pt-1.5 text-sm text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Direct contact */}
          <div
            className="rounded-2xl p-6 text-white shadow-md"
            style={{
              background: "linear-gradient(150deg, var(--primary-darker), oklch(0.10 0.05 155))",
            }}
          >
            <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-display)" }}>
              Prefer to talk to us?
            </h3>
            <p className="mt-1 text-sm text-white/70">
              Call or visit any of our branches — we'll quote you on the spot.
            </p>
            <a
              href="tel:+254722264464"
              className="mt-4 flex items-center gap-3 rounded-md bg-white/10 px-4 py-3 text-sm font-semibold transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" style={{ color: "var(--accent-red)" }} />
              +254 722 264 464
            </a>
            <Link
              to="/branches"
              className="group mt-3 flex items-center justify-between rounded-md px-4 py-3 text-sm font-semibold transition hover:brightness-110"
              style={{ background: "var(--color-maroon)" }}
            >
              <span className="flex items-center gap-3">
                <MapPin className="h-4 w-4" />
                Find a shop near you
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}

function QuotePreviewDialog({
  open,
  onOpenChange,
  data,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: QuoteEmailData | null;
  onSubmit: () => void;
}) {
  if (!data) return null;

  const previewValue = (value?: string) => value?.trim() || "Not provided";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[85vh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border bg-background p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-xl font-bold">Quote request preview</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                Review the information you’re about to send. This is not a priced quotation.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close preview"
                className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-md border border-input hover:bg-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Reference: {previewValue(data.reference)}
          </p>

          <section className="mt-6">
            <h3 className="mb-3 text-sm font-bold">Organisation and contact</h3>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <PreviewField label="Organisation" value={data.orgName} />
              <PreviewField label="Organisation type" value={data.orgType} />
              <PreviewField label="Contact person" value={data.contact} />
              <PreviewField label="Phone" value={data.phone} />
              <PreviewField label="Email" value={data.email} />
              <PreviewField label="Town / delivery location" value={data.town} />
              <PreviewField label="P.O. Box" value={data.pobox} />
              <PreviewField label="Needed by" value={data.neededBy} />
            </dl>
          </section>

          <section className="mt-6">
            <h3 className="mb-3 text-sm font-bold">Garments</h3>
            <div className="overflow-x-auto rounded-md border">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-muted text-xs uppercase">
                  <tr>
                    <th className="px-3 py-2">Garment</th>
                    <th className="px-3 py-2">Quantity</th>
                    <th className="px-3 py-2">Color / pattern</th>
                    <th className="px-3 py-2">Size / notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.garments.map((garment, index) => (
                    <tr key={`${garment.type}-${index}`}>
                      <td className="px-3 py-2">
                        {previewValue(garment.type)}
                        {garment.description && (
                          <span className="block text-xs text-muted-foreground">
                            {garment.description}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        {garment.quantity > 0 ? garment.quantity : "Not provided"}
                      </td>
                      <td className="px-3 py-2">{previewValue(garment.color)}</td>
                      <td className="px-3 py-2">{previewValue(garment.notes)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PreviewField
              label="Branding"
              value={data.branding.length ? data.branding.join(", ") : undefined}
            />
            <PreviewField label="Branding details" value={data.brandingDetails} />
            <div className="sm:col-span-2">
              <PreviewField label="Remarks" value={data.remarks} />
            </div>
          </section>

          <div className="mt-8 flex flex-col justify-end gap-3 sm:flex-row">
            <Dialog.Close asChild>
              <button
                type="button"
                className="w-full cursor-pointer rounded-md border border-maroon px-5 py-2.5 text-sm font-semibold text-maroon transition hover:bg-maroon hover:text-white sm:w-auto"
              >
                Continue editing
              </button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <button
                type="button"
                onClick={onSubmit}
                className="w-full cursor-pointer rounded-md bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary sm:w-auto"
              >
                Submit Quote
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PreviewField({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase text-muted-foreground">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap text-sm">{value?.trim() || "Not provided"}</dd>
    </div>
  );
}

/* ------- helpers ------- */
const inputCls =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-maroon)] focus-visible:border-[var(--color-maroon)] hover:border-foreground/30 disabled:cursor-not-allowed disabled:opacity-50";
const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground";

function Fieldset({
  num,
  title,
  children,
  last,
  required,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
  last?: boolean;
  required?: boolean;
}) {
  return (
    <fieldset className={last ? "" : "mb-8 border-b pb-8"}>
      <legend className="mb-4 flex items-center gap-3">
        <span
          className="grid h-8 min-w-8 place-items-center rounded-md px-2 font-mono text-xs font-bold text-white"
          style={{ background: "var(--color-maroon)" }}
        >
          {num}
        </span>
        <span className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
          {title}
          {required && <RequiredIndicator size="large" />}
        </span>
      </legend>
      {children}
    </fieldset>
  );
}

function Field({
  label,
  required,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="block">
        <span className={labelCls}>
          {label} {required && <RequiredIndicator />}
        </span>
        {children}
      </label>
    </div>
  );
}

function RequiredIndicator({ size = "small" }: { size?: "small" | "large" }) {
  const iconSize = size === "large" ? "h-5 w-5" : "h-3 w-3";

  return (
    <span
      role="img"
      aria-label="Required field"
      title="Required field"
      className="ml-1 inline-flex align-middle text-black"
    >
      <CircleHelp aria-hidden="true" className={iconSize} />
    </span>
  );
}
