/**
 * Showcase branding and contact details.
 * Contact buttons only appear once a value is filled in, so nothing points to a dummy number.
 */
export const studio = {
  name: 'Ārādhanā',
  sinhala: 'ආරාධනා',
  tagline: 'Digital wedding invitations, crafted in Sri Lanka',
  contact: {
    /** International format without + or spaces, e.g. "94771234567" */
    whatsapp: null as string | null,
    email: null as string | null,
  },
}

export const whatsappLink = (text: string) =>
  studio.contact.whatsapp ? `https://wa.me/${studio.contact.whatsapp}?text=${encodeURIComponent(text)}` : null
