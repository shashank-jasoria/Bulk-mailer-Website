export const blogPosts = [
  {
    "id": 1,
    "slug": "professional-email-templates",
    "category": "Email Templates",
    "title": "Reusable Templates for Everyday Professional Email",
    "description": "Create thoughtful text and HTML templates for requested information, meeting follow-ups, and project updates.",
    "date": "Dec 1, 2026",
    "publishedAt": "2026-12-01",
    "updatedAt": "2026-12-01",
    "readTime": "3 min read",
    "author": "Pacemailer",
    "image": "/blog/professional-email-templates.svg",
    "imageAlt": "Illustration of an email message and contact card",
    "intro": "A reusable template makes routine correspondence easier without losing the context of an individual conversation.",
    "sections": [
      {
        "id": "meeting-follow-up",
        "title": "A meeting follow-up",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Subject: Thank you for your time. Hi [Name], thank you for meeting today. As discussed, I am sharing the information you requested. Please let me know if anything needs clarification."
          }
        ]
      },
      {
        "id": "requested-documents",
        "title": "Send requested documents",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Subject: Requested document. Hi [Name], attached is the document you asked for. Please let me know if you need a different format or any additional details."
          }
        ]
      },
      {
        "id": "project-update",
        "title": "Share a project update",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Subject: Project update. Hi [Name], here is a brief update on our agreed next steps. [Add the relevant status, owner, and next milestone.]"
          }
        ]
      },
      {
        "id": "review-before-sending",
        "title": "Personalize before sending",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Check the recipient, subject, message, and attachments before sending. Use HTML when it improves clarity. Keep sender identity accurate and send only the communications the recipient has agreed to receive."
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "slug": "organize-professional-contacts",
    "category": "Productivity",
    "title": "How to Organize Your Professional Contacts",
    "description": "A simple workflow for manually managing contact information and keeping relevant correspondence organized.",
    "date": "Dec 1, 2026",
    "publishedAt": "2026-12-01",
    "updatedAt": "2026-12-01",
    "readTime": "3 min read",
    "author": "Pacemailer",
    "image": "/blog/organize-professional-contacts.svg",
    "imageAlt": "Illustration of an email message and contact card",
    "intro": "Accurate, authorized contact information helps you send the right message to the right person.",
    "sections": [
      {
        "id": "manual-contacts",
        "title": "Start with information you are authorized to use",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Enter the recipient name, email address and company using details they provided or authorized you to use. A publicly visible email address is not evidence of permission to receive commercial messages."
          }
        ]
      },
      {
        "id": "review-records",
        "title": "Keep records up to date",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Review a contact before using their information. Correct outdated details and remove records you no longer need. Keep information private and do not distribute contact lists."
          }
        ]
      },
      {
        "id": "permission",
        "title": "Respect communication preferences",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Record the purpose and source of any recipient permission outside the app if needed. Do not send unsolicited commercial messages. Honor requests to stop receiving email."
          }
        ]
      },
      {
        "id": "sending-history",
        "title": "Review your email activity",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Use your sending history to organize your work and avoid unnecessary repeated messages. A submission status or an estimated open event does not prove delivery or consent."
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "slug": "introducing-pacemailer",
    "category": "Product Updates",
    "title": "Introducing Pacemailer: A Workspace for Personalized Email",
    "description": "Explore manual contact management, reusable templates, visual email design and connected-account sending.",
    "date": "Dec 1, 2026",
    "publishedAt": "2026-12-01",
    "updatedAt": "2026-12-01",
    "readTime": "3 min read",
    "author": "Pacemailer",
    "image": "/blog/introducing-pacemailer.svg",
    "imageAlt": "Illustration of an email message and contact card",
    "intro": "Pacemailer brings contact organization and email preparation into one productivity workspace.",
    "sections": [
      {
        "id": "manage-contacts",
        "title": "Manage contacts",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Add known recipient details manually, review your contacts and keep their information organized."
          }
        ]
      },
      {
        "id": "create-templates",
        "title": "Create reusable templates",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Use text or HTML templates and the visual builder to prepare professional messages. Personalize them with relevant contact fields and use attachments when appropriate."
          }
        ]
      },
      {
        "id": "connect-account",
        "title": "Use your connected account",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Authorize a supported email account and initiate sending through that account. Send only communications the recipient has agreed to receive, and follow your email provider’s policies."
          }
        ]
      },
      {
        "id": "track-activity",
        "title": "Review activity",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Review sending status and available activity analytics. Optional open tracking is imperfect and must be used with any necessary permission."
          }
        ]
      }
    ]
  }
];

export function getBlogArticle(slug) {
  return blogPosts.find((post) => post.slug === slug) ?? null;
}

export const trendingPosts = blogPosts.slice(0, 3);
