export const siteConfig = {
  name: "SUPER Chris Pies and Pastries",
  shortName: "SUPER Chris Pies",
  tagline: "Super fresh pies. Pastries made with love.",
  oneLiner:
    "Fresh pies, pastries and custom cakes from a Nairobi bakery. Order on WhatsApp or join a hands-on baking class with SUPER Chris Pies and Pastries.",
  url: "https://super-chris-pies-and-pastries.vercel.app",
  email: "superchrispiesandpastries@gmail.com",
  phone: "0710832150",
  whatsappNumber: "254710832150",
  whatsappDisplay: "+254 710 832 150",
  location: "Nairobi, Kenya",
  serviceArea: "Serving Nairobi and surrounding areas across Kenya",
  locales: ["en", "sw"] as const,
  defaultLocale: "en" as const,
  cookieConsentKey: "super-chris-pies-cookie-consent",
};

export const whatsappUrl = (message: string) => {
  const number =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || siteConfig.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
