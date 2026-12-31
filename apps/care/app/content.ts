/* All wording is draft and needs approval. */
export type Row = [string, string];
export const services: Row[] = [
  ["International patient assistance", "A single point of contact for your questions and next steps."],
  ["Hospital coordination", "Communication with healthcare providers, subject to availability."],
  ["Treatment enquiry management", "Organising your enquiry so a provider can respond to it."],
  ["Medical appointment coordination", "Requesting appointment times. A time is confirmed only by the provider."],
  ["Travel assistance", "Planning flights and transfers around your appointments."],
  ["Visa documentation guidance", "Pointing you to the documents and official sources. Approval is never guaranteed."],
  ["Accommodation assistance", "Arranging options for you and your companions."],
  ["Language and communication support", "Helping you and the provider understand each other on arrangements."],
  ["Post-travel follow-up coordination", "Reminders based on your treating provider's instructions."],
];
export const steps: Row[] = [
  ["Submit your enquiry", "Share your requirements and contact details."],
  ["Initial coordination", "We review your enquiry and clarify what needs arranging."],
  ["Hospital coordination", "With your permission, we contact relevant providers, subject to availability."],
  ["Travel planning", "Help with travel, accommodation and documents."],
  ["Continued support", "We stay in contact throughout the agreed journey."],
];
export const faqs: Row[] = [
  ["Do you give medical advice?", "No. Qualified healthcare providers make all medical decisions. We help with the arrangements around them."],
  ["Which hospital will I go to?", "That is your choice. Nothing is shared with a hospital without your permission."],
  ["Can you guarantee a visa?", "No. Visa decisions are made by the relevant authorities."],
  ["What should I send first?", "Only your contact details, country and type of care. Do not send medical reports with your first message."],
];
export const destinations = ["India", "Turkey", "Thailand", "United Arab Emirates", "Singapore", "Malaysia"];

const soon = "This page is a placeholder and needs review by a legal professional before launch.";
export const pages: Record<string, { title: string; intro: string; rows?: Row[] }> = {
  about: { title: "About MEDIVANTA CARE", intro: "MEDIVANTA CARE is the international medical tourism division of MEDIVANTA, focused on helping patients navigate healthcare journeys across borders.", rows: [
    ["Our approach", "Organised coordination, clear communication and travel support."],
    ["Our boundary", "We coordinate. Licensed healthcare professionals provide the medical care."],
    ["Our vision", "To make cross-border healthcare journeys easier to understand and manage."]] },
  services: { title: "Medical travel services", intro: "Coordination services. They are separate from medical services provided by licensed professionals.", rows: services },
  destinations: { title: "Healthcare destinations", intro: "Destinations we are considering. Listing a country does not mean service or hospital partnerships are available there yet.", rows: destinations.map((d): Row => [d, "Coverage under review."]) },
  "how-it-works": { title: "How it works", intro: "Five stages, from your first message to follow-up.", rows: steps },
  "patient-support": { title: "Patient support", intro: "Common questions. Please never send medical records by ordinary email.", rows: faqs },
  contact: { title: "Contact us", intro: "Our email, telephone, WhatsApp and office address will be published here once confirmed." },
  privacy: { title: "Privacy policy", intro: soon },
  terms: { title: "Terms and conditions", intro: soon },
  "medical-disclaimer": { title: "Medical disclaimer", intro: "MEDIVANTA CARE does not provide medical advice, diagnosis or treatment and does not guarantee outcomes. In an emergency, contact your local emergency number. " + soon },
};
