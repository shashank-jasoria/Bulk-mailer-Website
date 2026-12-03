import React from "react";
import ProductSection from "./ProductSection";
import {
  UserPlus,
  Save,
  Users,
  Copy,
  WandSparkles,
  Paperclip,
  Timer,
  Send,
  MailCheck,
  Search,
  SlidersHorizontal,
  Sparkles,
  BarChart3,
  TrendingUp,
  Eye,
} from "lucide-react";

const productSections = [
  {
    eyebrow: "Contact management",
    title: "Save & manage your contacts.",
    description:
      "Keep the professional contacts you communicate with organized in one place.",
    features: [
      {
        icon: UserPlus,
        title: "Add a contact",
        description: "Manually enter a name, email address, and company.",
      },
      {
        icon: Save,
        title: "Maintain accurate details",
        description:
          "Review and update the information your contacts have provided.",
      },
      {
        icon: Users,
        title: "Stay organized",
        description: "Find, review, edit, and manage your saved contacts.",
      },
    ],
    preview: {
      title: "Add a contact",
      lines: [
        "Name: Alex Lee",
        "Email: alex@example.com",
        "Company: Example Studio",
      ],
    },
  },
  {
    eyebrow: "Email templates",
    title: "Write once. Personalize every time.",
    description:
      "Create reusable text or HTML emails with the visual builder, or customize a design from the template library.",
    features: [
      {
        icon: Copy,
        title: "Text & HTML templates",
        description:
          "Save frequently used messages or choose a prebuilt HTML design.",
      },
      {
        icon: WandSparkles,
        title: "Dynamic variables",
        description: "Personalize names, companies, and other contact details.",
      },
      {
        icon: Paperclip,
        title: "Attachments",
        description:
          "Include requested documents, portfolios, or other relevant files on supported plans.",
      },
    ],
    preview: {
      title: "Meeting follow-up",
      lines: [
        "Subject: Thank you for your time",
        "Hi Alex,",
        "Here is the information you requested.",
      ],
    },
  },
  {
    eyebrow: "Email sending",
    title: "Send through the email account you already use.",
    description:
      "Connect your authorized email account and send individual messages to recipients who have given permission or invited that specific correspondence.",
    features: [
      {
        icon: Send,
        title: "Your email account",
        description:
          "Initiate each email individually using your connected Gmail or Microsoft account.",
      },
      {
        icon: MailCheck,
        title: "Address validation",
        description:
          "Check a manually entered address on supported plans. Validation does not establish consent.",
      },
      {
        icon: Timer,
        title: "Sending status",
        description:
          "Review the status of messages you have submitted for sending.",
      },
    ],
    preview: {
      title: "Message details",
      lines: [
        "To: alex@example.com",
        "From: your connected account",
        "Template: Meeting follow-up",
      ],
    },
  },
  {
    eyebrow: "Email activity",
    title: "Keep track of your correspondence.",
    description:
      "Review sending history and supported engagement metrics from your dashboard.",
    features: [
      {
        icon: BarChart3,
        title: "Activity overview",
        description: "Review contacts and sent messages in one place.",
      },
      {
        icon: TrendingUp,
        title: "Template insights",
        description: "Review available template and activity statistics.",
      },
      {
        icon: Eye,
        title: "Optional open tracking",
        description:
          "View possible email opens where enabled and permitted. Opens are estimates, not proof of reading.",
      },
    ],
    preview: {
      title: "Activity overview",
      lines: [
        "Contact: Alex Lee",
        "Message: Meeting follow-up",
        "Status: Sent",
      ],
    },
  },
];

const productVideos = [
  "/Website-Save-v3.mp4",
  "/Website-Template-v3.mp4",
  "/Website-mail-v3.mp4",
  "/Website-Dashboard-v3.mp4",
];

export default function ProductOptions() {
  return (
    <section className="section" id="product">
      <div className="container">
        <div className="section-heading section-heading--center reveal">
          <p className="section-kicker">From contact to conversation</p>
          <h2>One workspace for your professional correspondence.</h2>
          <p>
            Manually add your contacts, prepare personalized emails, send each
            message individually through your connected account, and review your
            email activity in one place.
          </p>
        </div>

        <div className="product-stack">
          {productSections.map((section, index) => (
            <ProductSection
              key={section.title}
              {...section}
              videoSrc={productVideos[index]}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
