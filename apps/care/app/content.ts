/* All wording is draft and needs approval. */
import type { IconName } from "./icons";

export const noRecords = "Please do not send medical reports, diagnoses or identity documents.";

export const nav = [
  ["/about", "About"],
  ["/services", "Services"],
  ["/destinations", "Care in India"],
  ["/how-it-works", "How it works"],
  ["/patient-support", "Patient support"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
] as const;

export type Service = { icon: IconName; title: string; short: string; full: string };
export const services: Service[] = [
  { icon: "personal_injury", title: "International patient assistance",
    short: "A dedicated point of contact to answer practical questions and keep your family informed at each stage.",
    full: "A dedicated coordinator to answer practical questions in plain English and keep your family updated from your first enquiry onward." },
  { icon: "domain", title: "Hospital coordination",
    short: "Direct administrative liaison with international patient departments at hospitals you are considering.",
    full: "Administrative liaison with international patient desks at hospitals you are considering, helping clarify intake requirements." },
  { icon: "description", title: "Treatment enquiry management",
    short: "Organising your questions clearly and explaining what a hospital will ask for, so clinical teams can respond efficiently.",
    full: "Helping you organise written questions and understand what a hospital will ask for, so its team can review your enquiry smoothly." },
  { icon: "calendar_month", title: "Medical appointment coordination",
    short: "Aligning consultation dates, diagnostic schedules, and hospital admission windows before you fly.",
    full: "Aligning consultation dates, diagnostic windows, and hospital admission schedules to fit your travel dates. Only the hospital can confirm an appointment." },
  { icon: "flight", title: "Travel assistance",
    short: "Guidance on flight routing, airport pickup, and local transport for patients and companions.",
    full: "Practical help with flight options, airport pickup arrangements, and local transport for you and a companion." },
  { icon: "badge", title: "Visa documentation guidance",
    short: "Clear checklists for medical visa invitations and supporting paperwork required by embassies.",
    full: "Clear checklists for medical visa invitation letters and supporting paperwork required by embassies." },
  { icon: "hotel", title: "Accommodation assistance",
    short: "Helping you find calm, convenient places to stay near the hospital for recovery and family visits.",
    full: "Guidance on quiet, practical places to stay near the hospital for pre-appointment rest, recovery, and family members." },
  { icon: "translate", title: "Language and communication support",
    short: "Coordinating interpretation and clear written summaries so nothing important is lost in translation.",
    full: "Coordinating interpretation and clear written summaries so you understand every practical step in plain English." },
  { icon: "assignment_turned_in", title: "Post-travel follow-up coordination",
    short: "Helping you obtain your discharge notes and schedule remote follow-up check-ins once you are back home.",
    full: "Helping you obtain your discharge summary from the hospital and scheduling remote follow-up calls once you return home." },
];

export type Step = { icon: IconName; title: string; short: string; full: string; expect: string };
export const steps: Step[] = [
  { icon: "edit_note", title: "Submit your enquiry",
    short: "Tell us where you live, your preferred language, the type of care you are exploring, and how to reach you. Please do not send medical records.",
    full: "Share your name, country of residence, preferred language, the type of care you are exploring, and how to reach you. Do not send medical reports, diagnoses, or identity documents in this initial form.",
    expect: "A short form that asks only for the basics." },
  { icon: "support_agent", title: "Initial coordination",
    short: "A coordinator reviews your practical needs, preferred language, and travel timeline in plain English.",
    full: "A coordinator contacts you in plain English to understand your practical needs, preferred travel timeframe, language support requirements, and whether a family member will travel with you.",
    expect: "Unhurried answers about logistics, never medical advice or pressure to book." },
  { icon: "local_hospital", title: "Hospital coordination",
    short: "With your permission, we contact hospitals you are considering so licensed specialists can review your case and offer appointments.",
    full: "Once you choose a hospital to enquire with, and with your permission, we contact its international patient department. If its clinicians need your medical records, we explain how to share them securely with the hospital.",
    expect: "Clear communication of hospital schedules and administrative requirements." },
  { icon: "flight_takeoff", title: "Travel planning",
    short: "We help organise flights, nearby accommodation, and visa documentation checklists for you and a companion.",
    full: "We help you prepare visa documentation checklists, coordinate flight timing around your appointments, arrange airport pickup, and locate calm accommodation near the hospital.",
    expect: "Practical, step-by-step checklists before departure." },
  { icon: "verified_user", title: "Continued support",
    short: "During your stay and after you return home, we coordinate follow-up communication with your care team.",
    full: "During your stay, we stay available for language and logistical support. After you return home, we help coordinate discharge notes and remote follow-up check-ins with your clinical team.",
    expect: "Continuity of practical support until you are settled back home." },
];

export const faqs: [question: string, answer: string][] = [
  ["Do you give medical advice?", "No. MEDIVANTA CARE provides non-clinical coordination only. Licensed medical professionals at your chosen hospital provide all medical advice, diagnoses, and treatment."],
  ["Which hospital will I go to?", "You choose the hospital that feels right for you. We coordinate care in India. We help coordinate administrative enquiries with international patient departments."],
  ["Can you guarantee a visa?", "No. Visa decisions are made solely by the relevant embassy or immigration authority. We provide checklists for supporting documents and hospital invitation letters."],
  ["What does it cost?", "Sending an enquiry is free, and this website does not take payments. If you decide to go ahead, we charge a coordination fee, and you see it in writing before you agree to anything. Some hospitals may also pay us. We will tell you which ones before you choose. Hospital, travel and accommodation costs are separate."],
  ["What should I send first?", "Start with your name, country of residence, preferred language, the type of care you are exploring, and how to reach you. Please do not send medical reports, diagnoses, or identity documents."],
  ["Can a family member travel with me?", "Yes. We coordinate travel and nearby accommodation options with both the patient and a companion in mind. Visa decisions for companions are also made by the relevant authority."],
  ["Can I have my details deleted?", "Yes. Use the Your data page, linked at the bottom of every page, to ask for a copy, a correction or deletion, or to withdraw your consent."],
];

export const weDo = [
  ["Coordinate", "Organise hospital enquiries, appointment schedules, and practical logistics in one place."],
  ["Communicate", "Keep updates clear, timely, and written in plain English for patients and family members."],
  ["Arrange travel support", "Assist with flights, airport transfers, accommodation options, and visa paperwork checklists."],
];
export const weDoNot = [
  ["Give medical advice", "Only licensed doctors and clinical teams diagnose conditions or recommend treatment."],
  ["Guarantee outcomes", "Every medical procedure carries clinical risks that your treating specialist will explain directly."],
  ["Guarantee visas", "Visa decisions are made solely by the relevant embassy or immigration authority."],
];

/* India is the only destination at launch. No hospital partnerships are confirmed, so do not imply any. */
export const india: { icon: IconName; title: string; text: string }[] = [
  { icon: "local_hospital", title: "You choose the hospital", text: "We contact the hospitals in India that you are considering. We do not own, endorse or rank hospitals, and each hospital decides whether it can treat you." },
  { icon: "badge", title: "Visa paperwork", text: "We provide checklists for supporting documents and hospital invitation letters. Visa decisions are made solely by the Indian authorities." },
  { icon: "flight", title: "Travel and stay", text: "We help with flight options, airport pickup, interpretation, and a place to stay near the hospital for you and a companion." },
];

export const about: { icon: IconName; title: string; text: string }[] = [
  { icon: "handshake", title: "Our approach", text: "We communicate in plain English, move at your pace, and keep every logistical step, from enquiry to travel and follow-up, organised through one dedicated coordinator." },
  { icon: "shield", title: "Our boundary", text: "We are strictly non-clinical coordinators. We do not give medical advice, diagnose conditions, guarantee clinical outcomes, or guarantee visa decisions. Licensed medical professionals provide all clinical care." },
  { icon: "visibility", title: "Our vision", text: "A world where international patients and their families can explore care abroad with transparent administrative support, clear boundaries, and less unnecessary stress." },
];

/* Placeholder legal text from the design. A lawyer must replace or approve it before launch. */
export type Legal = { title: string; intro: string; sections: [heading: string, text: string][] };
export const legal: Record<"privacy" | "terms" | "disclaimer", Legal> = {
  privacy: {
    title: "Privacy policy",
    intro: "How the details in your enquiry are handled.",
    sections: [
      ["Details we ask for", "When you submit an initial enquiry, we only ask for your name, country of residence, preferred language, general type of care, and contact method."],
      ["Details we do not want", "Please do not send medical reports, diagnoses, or identity documents through this website."],
      ["Cookies", "This website sets no cookies and has no analytics, advertising or social media trackers, so it shows no cookie banner."],
      ["Your choices", "You can ask for a copy of your details, a correction or deletion, or withdraw your consent, on the Your data page linked at the bottom of every page."],
    ],
  },
  terms: {
    title: "Terms and conditions",
    intro: "The general terms and boundaries for using the MEDIVANTA CARE website and enquiry service.",
    sections: [
      ["About this notice", "We write these terms in plain English so patients and family members can read them easily before sharing any contact details."],
      ["Scope of coordination", "MEDIVANTA CARE provides non-clinical medical travel coordination. Our role is limited to administrative communication, enquiry organisation, travel logistics guidance, accommodation assistance, and language support."],
      ["Visas and travel", "We provide checklists for visa documentation and travel planning, but we cannot guarantee visa approval, appointment availability, or clinical outcomes. Visa decisions rest solely with the relevant embassy or immigration authority."],
    ],
  },
  disclaimer: {
    title: "Medical disclaimer",
    intro: "The boundary between coordination and clinical care.",
    sections: [
      ["No medical advice", "MEDIVANTA CARE does not provide medical advice, diagnosis or treatment, and does not guarantee outcomes. All clinical assessments, treatment plans, and medical procedures are provided exclusively by licensed healthcare professionals at your chosen hospital."],
      ["Emergencies", "This website is not an emergency service. In an emergency, contact your local emergency number immediately."],
    ],
  },
};
