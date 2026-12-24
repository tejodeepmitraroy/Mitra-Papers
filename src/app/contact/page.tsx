"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  Building2,
  ExternalLink,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { STORE_INFO } from "@/data/storeInfo";
import { CATEGORIES } from "@/data/categories";

const ENQUIRY_TYPES = [
  "General Product Enquiry",
  ...CATEGORIES.map((category) => category.name),
  "Bulk / Wholesale Order",
  "Custom Rubber Stamps & Printing",
  "Other",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          enquiryType,
          message: message.trim(),
          source: "Contact Page",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Could not send your enquiry right now. Please try again or call/WhatsApp our store."
        );
        return;
      }

      setSubmittedEmail(email.trim());
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setEnquiryType(ENQUIRY_TYPES[0]);
      setMessage("");
    } catch {
      setError(
        "Network error while sending your enquiry. Please check your connection or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Mitra Papers! I am contacting you from your website regarding ${enquiryType}.`
  );

  return (
    <div className="py-10 md:py-16 bg-paper-texture min-h-screen space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Title */}
        <div className="space-y-3 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600 bg-sage-100 px-3 py-1 rounded-full border border-sage-200">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-olive-950">
            Visit Our Gora Bazar Store or Enquire Online
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-800">
            Have questions about paper GSM, notebook registers, bulk office supplies, or art tools? Contact <strong>Mitra Papers</strong> today or drop by our store in Dum Dum Cantonment.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Store Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sage-200 shadow-card space-y-6">
              
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600">
                  Store Details
                </span>
                <h2 className="text-2xl font-bold font-serif text-olive-950 mt-1">
                  Mitra Papers
                </h2>
                <p className="text-xs italic text-sage-600 font-serif">
                  "Stationery With Trust" — 30+ Years Legacy
                </p>
              </div>

              <div className="space-y-4 text-xs text-charcoal-800 pt-2 border-t border-sage-100">
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 text-olive-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-olive-900 font-semibold">Store Address:</strong>
                    <span>{STORE_INFO.address.fullAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 text-olive-800 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-olive-900 font-semibold">Phone Number:</strong>
                    <span>{STORE_INFO.contactPlaceholder.phone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 text-olive-800 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <strong className="block text-olive-900 font-semibold">WhatsApp Enquiry:</strong>
                    <span>{STORE_INFO.contactPlaceholder.whatsapp}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 text-olive-800 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-olive-900 font-semibold">Email:</strong>
                    <span>{STORE_INFO.contactPlaceholder.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-100 text-olive-800 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-olive-900 font-semibold">Store Opening Hours:</strong>
                    <span>{STORE_INFO.contactPlaceholder.hours}</span>
                  </div>
                </div>

              </div>

              {/* Direct Actions Stack */}
              <div className="pt-4 border-t border-sage-100 space-y-2">
                <a
                  href={`tel:${STORE_INFO.contactPlaceholder.phone.replace(/[^0-9+]/g, "")}`}
                  className="w-full py-3 px-4 bg-gold-600 hover:bg-gold-700 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>Call Store Now ({STORE_INFO.contactPlaceholder.phone})</span>
                </a>

                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-olive-800 hover:bg-olive-900 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-gold-400" />
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 text-sage-300" />
                </a>

                <a
                  href={`https://wa.me/${STORE_INFO.contactPlaceholder.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sage-200 shadow-card">
              
              <div className="mb-6 space-y-1">
                <h3 className="text-xl font-bold font-serif text-olive-950">
                  Send a Direct Store Enquiry
                </h3>
                <p className="text-xs text-charcoal-800">
                  Fill out your details below and our store representative in Gora Bazar will contact you back.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 bg-sage-100 text-olive-800 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 text-olive-800" />
                  </div>
                  <h4 className="text-xl font-bold text-olive-900">Enquiry Submitted!</h4>
                  <p className="text-xs text-charcoal-800 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to <strong>Mitra Papers</strong>. We have received your enquiry and sent a confirmation email to <strong>{submittedEmail}</strong>. Our store team will contact you today.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-olive-800 bg-sage-100 hover:bg-sage-200 border border-sage-300 rounded-xl transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 text-xs text-red-900 bg-red-50 border border-red-200 rounded-xl"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Sen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-ivory-50 border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        Phone / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 9477242453"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-ivory-50 border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-ivory-50 border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        Enquiry Type
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-ivory-50 border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 outline-none"
                      >
                        {ENQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                      Your Message / Product List *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Specify the stationery items, quantities, or questions you have..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-ivory-50 border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 bg-olive-800 hover:bg-olive-900 disabled:bg-olive-700 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 text-gold-400 animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-gold-400" />
                        <span>Send Enquiry</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-sage-600">
                    We respect your privacy. All enquiries are sent directly to store administration.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

        {/* Embedded Google Maps Section */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 border border-sage-200 shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-sage-100 pb-4">
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-serif text-olive-950">
                Store Location Map — Gora Bazar, Dum Dum Cantonment
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-800 mt-0.5">
                Conveniently located for local residents, students, and businesses in Dum Dum Cantonment area, West Bengal.
              </p>
            </div>
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-olive-800 hover:text-gold-600 transition-colors flex items-center gap-1.5 shrink-0 bg-sage-50 px-3 py-2 rounded-xl border border-sage-200"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative w-full rounded-2xl overflow-hidden border border-sage-200 shadow-inner bg-ivory-100 min-h-[300px] sm:min-h-[380px] flex flex-col justify-end p-3 sm:p-6">
            <iframe
              title="Mitra Papers Store Location Map"
              src={STORE_INFO.googleMapsEmbedUrl}
              className="w-full h-full absolute inset-0 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            
            {/* Directions Floating Card Overlay (hidden on mobile) */}
            <div className="hidden sm:flex relative z-10 p-4 sm:p-5 bg-white/95 backdrop-blur-md rounded-2xl border border-sage-200 shadow-lg flex-row items-center justify-between gap-3 max-w-lg w-full">
              <div className="flex items-center gap-3 text-left w-full sm:w-auto">
                <div className="w-10 h-10 rounded-full bg-olive-800 text-gold-400 flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-olive-950">Mitra Papers Store Location</h4>
                  <p className="text-[11px] text-charcoal-800">Gora Bazar, Dum Dum Cantonment, Kolkata</p>
                </div>
              </div>
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold text-white bg-olive-800 hover:bg-olive-900 rounded-xl shadow-md transition-colors text-center flex items-center justify-center gap-2 shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                <span>Navigate via Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Store Visit CTA */}
        <div className="bg-olive-900 text-white rounded-3xl p-8 text-center space-y-3">
          <h2 className="text-2xl font-bold font-serif text-gold-400">Need stationery today? Visit Mitra Papers.</h2>
          <p className="text-xs text-sage-200 max-w-xl mx-auto">
            Drop by our physical store in Gora Bazar for immediate stock availability and friendly paper guidance.
          </p>
        </div>

      </div>
    </div>
  );
}
