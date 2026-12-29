"use client";

interface InterestModalProps {
  isOpen: boolean;
  propertyTitle: string;
  propertyId: number;
  propertySlug: string;
}

export default function InterestModal({
  isOpen,
  propertyTitle,
  propertyId,
  propertySlug,
}: InterestModalProps) {
  if (!isOpen) return null;

  const message = `🏡 Property Inquiry

🏠 Property: ${propertyTitle}

🆔 Property ID: ${propertyId}

🔗 Property Link:
https://rsnestates.com/properties/${propertySlug}

I'm interested in this property. Please share more details and arrange a site visit.`;

  const whatsappUrl = `https://wa.me/919887047255?text=${encodeURIComponent(message)}`;

  if (typeof window !== "undefined") {
    window.location.href = whatsappUrl;
  }

  return null;
}