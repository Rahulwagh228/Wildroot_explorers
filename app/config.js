// Edit these values to update contact info across the site.
export const SITE = {
  brand: 'WildRoot Explorers',
  tagline: 'Weekend Wilderness Trips',
  established: 2024,

  // ⚠️ Replace with your real WhatsApp number in international format (no +, no spaces).
  // Example for India: '919876543210'
  whatsappNumber: '919607848858',
  whatsappMessage: 'Hi WildRoot Explorers! I want to know more about your upcoming trips.',

  instagram: 'https://www.instagram.com/wildroot_explorer/',
  // email: 'hello@wildrootexplorers.in',
  location: 'India',
};

export const waLink = () =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
