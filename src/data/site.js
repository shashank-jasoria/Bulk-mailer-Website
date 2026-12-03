export const site = {
  // Temporary product name. Change this once the final brand name is decided.
  name: "Pacemailer",
  chromeStoreUrl: "#",
  loginUrl: "#",
  docsUrl: "#",
  pricingUrl: "#pricing",
};

export const workflow = [
  "Add a contact manually",
  "Choose or create a template",
  "Personalize the message",
  "Use your connected account",
  "Send an individual email with recipient permission",
  "Review sending activity",
];

export const plans = [
  {
    name: "Free",
    label: "Get started",
    description:
      "For trying the workflow and keeping everyday email organized.",
    features: [
      "10 individual emails / day",
      "1 reusable template",
      "2 custom variables",
      "1 connected email account",
    ],
  },
  {
    name: "Core",
    label: "Most practical",
    description:
      "For professional correspondence with address validation and more template options.",
    featured: true,
    features: [
      "10 individual emails / day",
      "Email validation before send",
      "2 reusable templates",
      "4 custom variables",
      "2 attachments up to 1 MB",
      "Limited dashboard access",
    ],
  },
  {
    name: "Pro",
    label: "Advanced features",
    description:
      "For more template and account options, deeper analytics, and open tracking.",
    features: [
      "10 individual emails / day",
      "Email validation before send",
      "5 reusable templates",
      "10 custom variables",
      "5 attachments up to 10 MB",
      "3 connected email accounts",
      "Open tracking + analytics",
    ],
  },
];

export const faqs = [
  { question: "How do I add a contact?", answer: "Enter the recipient's name, email address, and company manually using details you are authorized to use." },
  { question: "What does Pacemailer do?", answer: "Pacemailer helps you manage contacts, create reusable text or HTML templates, personalize messages, and send through an authorized email account." },
  { question: "Can I use my own email account?", answer: "Yes. Connect a supported Gmail or Microsoft account and send using the permissions you authorize." },
  { question: "Can I send unsolicited commercial emails?", answer: "No. Pacemailer prohibits spam and unsolicited commercial email. Send only individual professional communications the recipient has agreed to receive or reasonably expects based on how they shared their contact details, respect requests to stop, and follow your email provider's policies." },
  { question: "Does address validation establish consent?", answer: "No. Validation only estimates whether an address is technically valid. It does not establish permission to email someone." },
  { question: "Where do I manage contacts and analytics?", answer: "Use the Pacemailer extension and its dashboard to manage contacts, templates, and available email activity. The website provides account and billing tools." },
];
