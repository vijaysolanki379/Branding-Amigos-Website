
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Send } from "lucide-react";
import { apiPost, ApiError } from "@/lib/api";

const BUDGETS = [
  "Under ₹10,000 / month",
  "₹10,000–₹25,000 / month",
  "₹25,000–₹50,000 / month",
  "₹50,000–₹1,00,000 / month",
  "Above ₹1,00,000 / month",
  "Not decided yet",
];

const FIELD =
  "mt-1.5 w-full rounded-lg border border-white/10 bg-[#080B25] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/20";

const LABEL =
  "block text-[10px] font-medium uppercase tracking-[0.16em] text-[#AAB1CB]";

export function ConsultationForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    website: "",
    budget: "",
    goals: "",
  });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const update = (field: string, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    setSending(true);
    setError("");

    try {
      await apiPost("/contact", {
        name: form.name.trim(),
        business: form.business.trim() || undefined,
        email: form.email.trim(),
        phone: form.phone.trim(),
        website: form.website.trim() || undefined,
        services: [],
        budget: form.budget || undefined,
        goals: form.goals.trim(),
      });

      navigate("/thank-you");
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        setError("Please check your details and complete all required fields.");
      } else {
        setError(
          "We couldn't send your request right now. Please try again or contact us on WhatsApp."
        );
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1D254D] bg-[#0C1030] p-5 shadow-xl sm:p-6">
      <div className="mb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.23em] text-[#FF5A36]">
          LET'S BUILD YOUR GROWTH
        </p>
        <h2 className="mt-1.5 font-heading text-2xl text-white">
          Request a free consultation
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#AAB1CB]">
          Share your requirements and our team will get back to you within one business day.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={LABEL}>
            Full name *
            <input
              required
              minLength={2}
              maxLength={120}
              autoComplete="name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={FIELD}
            />
          </label>

          <label className={LABEL}>
            Business / company
            <input
              maxLength={160}
              autoComplete="organization"
              value={form.business}
              onChange={(e) => update("business", e.target.value)}
              className={FIELD}
            />
          </label>

          <label className={LABEL}>
            Business email *
            <input
              required
              type="email"
              maxLength={254}
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={FIELD}
            />
          </label>

          <label className={LABEL}>
            Phone / WhatsApp *
            <input
              required
              type="tel"
              minLength={7}
              maxLength={40}
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={FIELD}
            />
          </label>

          <label className={LABEL}>
            Website (optional)
            <input
              type="url"
              maxLength={300}
              autoComplete="url"
              value={form.website}
              onChange={(e) => update("website", e.target.value)}
              className={FIELD}
            />
          </label>

          <label className={LABEL}>
            Monthly marketing budget
            <select
              value={form.budget}
              onChange={(e) => update("budget", e.target.value)}
              className={FIELD}
            >
              <option value="" className="bg-[#0C1030]">
                Not specified
              </option>
              {BUDGETS.map((budget) => (
                <option key={budget} value={budget} className="bg-[#0C1030]">
                  {budget}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className={LABEL}>
          Tell us about your goals / requirements *
          <textarea
            required
            minLength={10}
            maxLength={4000}
            rows={3}
            value={form.goals}
            onChange={(e) => update("goals", e.target.value)}
            className={`${FIELD} resize-y`}
          />
        </label>

        {error && (
          <p
            role="alert"
            data-testid="contact-form-error"
            className="rounded-lg border border-[#FF5A36]/30 bg-[#FF5A36]/10 px-4 py-3 text-sm text-[#FF9A83]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          data-testid="contact-form-submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#FF3E14] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {sending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending request…
            </>
          ) : (
            <>
              Send consultation request
              <Send className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-[10px] leading-relaxed text-[#7F88AA]">
          Your details are used only to respond to your enquiry. We do not sell your information.
        </p>
      </form>
    </div>
  );
}
