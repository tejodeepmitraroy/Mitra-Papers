"use client";

import React, { useState } from "react";
import { X, Send, CheckCircle2, MessageSquare, Phone, Loader2, AlertCircle } from "lucide-react";
import { Product } from "@/data/products";
import { STORE_INFO } from "@/data/storeInfo";

interface EnquiryModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryModal({ product, isOpen, onClose }: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setError("");
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const resetAndClose = () => {
    setSubmitted(false);
    setSubmittedEmail("");
    setError("");
    setName("");
    setPhone("");
    setEmail("");
    setQuantity("1");
    setMessage("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const qtyText = quantity.trim();
    const noteText = message.trim();
    const combinedMessage = [
      qtyText ? `Estimated Qty: ${qtyText}` : "",
      noteText,
    ]
      .filter(Boolean)
      .join(" | ");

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
          enquiryType: product.category,
          message: combinedMessage,
          product: product.name,
          source: "Product Modal",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Could not send your enquiry right now. Please try again or reach us via WhatsApp or phone."
        );
        return;
      }

      setSubmittedEmail(email.trim());
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setQuantity("1");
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
    `Hello Mitra Papers! I am interested in inquiring about "${product.name}" (Category: ${product.category}). Please let me know price & availability.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-olive-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-ivory-50 rounded-2xl shadow-2xl overflow-hidden z-10 border border-sage-200 animate-in fade-in zoom-in duration-200 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-olive-800 text-white p-4 sm:p-5 flex items-center justify-between shrink-0 border-b border-olive-700">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-400 block">
              Product Enquiry
            </span>
            <h3 className="text-base sm:text-lg font-bold font-serif leading-tight line-clamp-1">
              {product.name}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 rounded-full text-sage-200 hover:text-white hover:bg-olive-700 transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 bg-sage-100 text-olive-800 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-olive-800" />
              </div>
              <h4 className="text-lg font-bold text-olive-800">
                Enquiry Sent Successfully!
              </h4>
              <p className="text-xs text-charcoal-800 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting <strong>Mitra Papers</strong> regarding <strong>{product.name}</strong>. We have sent a confirmation email to <strong>{submittedEmail}</strong> and our store team will contact you today.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-2 inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-olive-800 bg-sage-100 hover:bg-sage-200 border border-sage-300 rounded-xl transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 text-xs text-red-900 bg-red-50 border border-red-200 rounded-xl"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="p-3 bg-sage-100/70 rounded-xl border border-sage-200 text-xs flex justify-between items-center gap-2">
                <div>
                  <span className="text-sage-600 block text-[10px] uppercase font-semibold">Category</span>
                  <span className="font-semibold text-olive-900">{product.category}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sage-600 block text-[10px] uppercase font-semibold">Price Info</span>
                  <span className="font-bold text-gold-600">Contact Store for Price</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 focus:border-transparent outline-none shadow-sm"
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
                    className="w-full px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 focus:border-transparent outline-none shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    className="w-full px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 focus:border-transparent outline-none shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                    Estimated Quantity
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2 Reams / 10 Pens"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 focus:border-transparent outline-none shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                  Enquiry Message / Extra Note
                </label>
                <textarea
                  rows={2}
                  placeholder="Ask about bulk pricing, brand options, or store availability..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm bg-white border border-sage-300 rounded-xl focus:ring-2 focus:ring-olive-800 focus:border-transparent outline-none resize-none shadow-sm"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 sm:py-3 px-3 bg-olive-800 hover:bg-olive-900 disabled:bg-olive-700 disabled:cursor-not-allowed text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 text-gold-400 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-gold-400" />
                      <span>Submit Enquiry</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/${STORE_INFO.contactPlaceholder.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 sm:py-3 px-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={`tel:${STORE_INFO.contactPlaceholder.phone.replace(/[^0-9+]/g, "")}`}
                  className="w-full py-2.5 sm:py-3 px-3 bg-gold-600 hover:bg-gold-700 text-white font-semibold text-xs rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span>Call Store</span>
                </a>
              </div>

              <p className="text-[11px] text-center text-sage-600 pt-1">
                You can also visit <strong>Mitra Papers</strong> in Gora Bazar, Dum Dum Cantonment directly.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
