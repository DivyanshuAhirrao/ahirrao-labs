// Contact details: replace the placeholder values with the real ones.
export const SITE = {
  name: "Ahirrao Labs",
  tagline: "Engineering Digital Excellence.",
  founder: "Divyanshu Ahirrao",
  url: "https://divyanshuahirrao.com",
  email: "hello@ahirraolabs.com",
  whatsapp: "917972814411", // digits only, with country code
  whatsappLabel: "+917972814411",
  bookingUrl: "#contact",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/divyanshu-ahirrao-038537245" },
    { label: "GitHub", href: "https://github.com/DivyanshuAhirrao" },
    { label: "X", href: "https://x.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
} as const;

export const whatsappLink = (text = "Hi Ahirrao Labs, I'd like to discuss a project.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailtoLink = (subject = "Project enquiry") =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
