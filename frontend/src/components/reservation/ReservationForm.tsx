import { useState, FormEvent } from "react";
import {
  Calendar,
  Clock,
  Users,
  User,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useReservation } from "../../hooks/useReservation";

const TIME_SLOTS = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
];

const today = new Date().toISOString().split("T")[0];

export const ReservationForm = () => {
  const { submit, loading, error, success, message, reset } = useReservation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    specialRequests: "",
  });

  const set = (field: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit({ ...form, guests: Number(form.guests) });
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-forest-100 flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-forest-600" />
        </div>
        <div>
          <h3 className="font-display text-2xl text-espresso-950 mb-2">
            Table Reserved!
          </h3>
          <p className="font-body text-espresso-500 max-w-sm">{message}</p>
        </div>
        <button
          onClick={reset}
          className="font-sans text-sm text-espresso-600 underline underline-offset-4 hover:text-espresso-900 transition-colors"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <p className="font-sans text-sm">{error}</p>
        </div>
      )}

      {/* Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-name"
            className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
          >
            Full Name <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-400" />
            <input
              id="res-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Your full name"
              className="input-field pl-10"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="res-email"
            className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
          >
            Email <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-400" />
            <input
              id="res-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="your@email.com"
              className="input-field pl-10"
            />
          </div>
        </div>
      </div>

      {/* Phone + Guests */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-phone"
            className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
          >
            Phone <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-400" />
            <input
              id="res-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="input-field pl-10"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="res-guests"
            className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
          >
            Guests <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-400" />
            <select
              id="res-guests"
              required
              value={form.guests}
              onChange={(e) => set("guests", parseInt(e.target.value))}
              className="input-field pl-10 appearance-none bg-white"
              title="Number of guests"
            >
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "person" : "people"}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Date + Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-date"
            className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
          >
            Date <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-400" />
            <input
              id="res-date"
              type="date"
              required
              value={form.date}
              min={today}
              onChange={(e) => set("date", e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="res-time"
            className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
          >
            Time <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-espresso-400" />
            <select
              id="res-time"
              required
              value={form.time}
              onChange={(e) => set("time", e.target.value)}
              className="input-field pl-10 appearance-none bg-white"
              title="Reservation time"
            >
              <option value="">Select a time</option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Special Requests */}
      <div>
        <label
          htmlFor="res-requests"
          className="font-sans text-xs tracking-wider uppercase text-espresso-600 block mb-2"
        >
          Special Requests
        </label>
        <textarea
          id="res-requests"
          rows={3}
          value={form.specialRequests}
          onChange={(e) => set("specialRequests", e.target.value)}
          placeholder="Dietary requirements, occasion, seating preference…"
          className="input-field resize-none"
        />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full">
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
            Confirming reservation…
          </span>
        ) : (
          "Reserve My Table"
        )}
      </button>

      <p className="font-sans text-xs text-espresso-400 text-center">
        You'll receive a confirmation by email within 30 minutes
      </p>
    </form>
  );
};
