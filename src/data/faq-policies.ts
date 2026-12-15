import type { FaqPolicyCategory, FaqPolicyItem } from "@/types";

export const faqPolicySections: FaqPolicyCategory[] = [
  {
    id: "appointments",
    label: "Appointments",
    icon: "calendar",
    defaultOpen: true,
    items: [
      {
        question: "How do I book an appointment?",
        answer:
          "Tap Book to open Tony Lucca's Square booking page. Square handles available times, service selection, and appointment details.",
        status: "confirmed",
        defaultOpen: true,
      },
      {
        question: "Do I need to create an account to book?",
        answer:
          "You do not need an account on Lucca's Hair. Square may ask for the contact details needed to manage your appointment.",
        status: "confirmed",
      },
      {
        question: "Can I reschedule my appointment?",
        answer:
          "Use your Square appointment details when available, or contact Tony directly if you need help changing your time.",
        status: "tbd",
      },
      {
        question: "Do you accept walk-ins?",
        answer:
          "Check Square for a time before heading over. For a same-day request, text Tony.",
        status: "tbd",
      },
      {
        question: "What if I'm running late?",
        answer:
          "Text or call Tony with your expected arrival time so he can let you know if the appointment still works.",
        status: "tbd",
      },
    ],
  },
  {
    id: "cancellation-policy",
    label: "Cancellation Policy",
    icon: "x-circle",
    items: [
      {
        question: "What is the cancellation policy?",
        answer:
          "Contact Tony as soon as you know you need to cancel or change your appointment.",
        status: "tbd",
      },
      {
        question: "Is there a no-show fee?",
        answer:
          "Please ask Tony about any fees before booking. If you can’t make it, let him know as soon as possible.",
        status: "tbd",
      },
    ],
  },
  {
    id: "payments",
    label: "Payments",
    icon: "credit-card",
    items: [
      {
        question: "How do I pay?",
        answer:
          "Check your Square appointment details or ask Tony which payment methods he accepts.",
        status: "tbd",
      },
      {
        question: "Are prices final?",
        answer:
          "A cut is $20. For any additional service, check the price with Tony before your visit.",
        status: "confirmed",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    icon: "scissors",
    items: [
      {
        question: "What can I book online?",
        answer: "Choose Cuts on Square for a 20-minute haircut.",
        status: "confirmed",
      },
      {
        question: "Where can I see service details?",
        answer:
          "Visit Services to see the menu. Text Tony to check availability for anything beyond a cut.",
        status: "confirmed",
      },
    ],
  },
  {
    id: "store-policies",
    label: "Store Policies",
    icon: "shield",
    items: [
      {
        question: "Can I buy products online?",
        answer:
          "Online orders aren’t available yet. You can still ask Tony for a recommendation during your visit.",
        status: "tbd",
      },
      {
        question: "Can I ask Tony about products?",
        answer:
          "Yes. Use the text option or ask during your appointment for product recommendations.",
        status: "confirmed",
      },
    ],
  },
];

export const faqItems: FaqPolicyItem[] = faqPolicySections.flatMap(
  (section) => section.items,
);
