import { useState, FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  AlertCircle,
  Send,
} from "lucide-react";
import { sendContactMessage } from "../services/api";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "24 Roaster's Lane, Bole District\nAddis Ababa, Ethiopia",
  },
  { icon: Phone, label: "Phone", value: "+251 911 000 000" },
  { icon: Mail, label: "Email", value: "hello@aromocoffee.com" },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri: 7am–9pm\nSat: 8am–10pm · Sun: 9am–8pm",
  },
];

export const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (field: string, value: string) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await sendContactMessage(form);
      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setError(
        "Failed to send your message. Please try again or email us directly.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400&q=80"
          alt="Contact"
          className="page-hero-bg object-cover"
        />
        <div className="page-hero-overlay" />
        <div className="relative page-container text-center">
          <span className="section-label text-espresso-400">Get in Touch</span>
          <h1 className="font-display text-6xl md:text-7xl text-cream-50 font-medium">
            Contact Us
          </h1>
          <p className="font-body text-cream-200/60 mt-6 max-w-md mx-auto leading-relaxed">
            Questions, feedback, events? We'd love to hear from you.
          </p>
        </div>
      </div>

      <section className="py-28 bg-cream-50">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Info */}
            <div>
              <span className="section-label">Find Us</span>
              <h2 className="section-heading mb-10">We're Here For You</h2>

              <div className="space-y-8">
                {contactInfo.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-5">
                    <div className="w-10 h-10 border border-espresso-200 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-espresso-500" />
                    </div>
                    <div>
                      <p className="font-sans text-xs tracking-widest uppercase text-espresso-500 mb-1">
                        {label}
                      </p>
                      <p className="font-body text-espresso-800 whitespace-pre-line leading-relaxed">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-12 bg-espresso-100 aspect-video flex items-center justify-center border border-espresso-200">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-espresso-400 mx-auto mb-2" />
                  <p className="font-sans text-sm text-espresso-500">
                    Bole District, Addis Ababa
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs text-espresso-600 underline underline-offset-4 hover:text-espresso-900 transition-colors mt-1 block"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              <span className="section-label">Send a Message</span>
              <h2 className="section-heading mb-10">Write to Us</h2>

              {success ? (
                <div className="flex flex-col items-center py-16 text-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-forest-100 flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-forest-600" />
                  </div>
                  <h3 className="font-display text-2xl text-espresso-950">
                    Message Sent!
                  </h3>
                  <p className="font-body text-espresso-500 max-w-sm">
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="font-sans text-sm text-espresso-600 underline underline-offset-4"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="flex gap-3 p-4 bg-red-50 border border-red-200 text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <p className="font-sans text-sm">{error}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        placeholder="Your name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        placeholder="your@email.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => set("subject", e.target.value)}
                      placeholder="How can we help?"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      placeholder="Tell us what's on your mind…"
                      className="input-field resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2 justify-center">
                        <svg
                          className="animate-spin h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
