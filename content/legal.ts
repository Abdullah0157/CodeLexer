export type LegalDoc = {
  slug: string;
  title: string;
  updated: string; // ISO
  intro: string;
  sections: { heading: string; body: string[] }[];
};

/**
 * Legal documents. DRAFT starting points, have counsel review and
 * adapt to your jurisdictions before you rely on them. Kept plain and
 * readable; the template renders a TOC from the section headings.
 */
export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "2026-08-01",
    intro:
      "This policy explains what personal data CodeLexer collects, why, and the choices you have. We collect as little as we can and never sell it.",
    sections: [
      { heading: "What we collect", body: [
        "Information you send us, for example, the details in a project enquiry or job application (name, work email, company, and the message you write).",
        "Basic technical data your browser shares automatically, such as approximate location and device type, used only to keep the site secure and working.",
      ]},
      { heading: "How we use it", body: [
        "To respond to your enquiry and, if it's a fit, to scope work together.",
        "To operate, secure and improve the website. We do not use your enquiry to build advertising profiles.",
      ]},
      { heading: "Sharing", body: [
        "We share personal data only with service providers that help us run the business (for example, email delivery), under contracts that require them to protect it. We do not sell personal data.",
      ]},
      { heading: "Your rights", body: [
        "Depending on where you live, you may have the right to access, correct or delete your data, or object to certain processing. Contact us to exercise these rights and we'll respond within the timeframe the law requires.",
      ]},
      { heading: "Contact", body: [
        "Questions about this policy? Email us and we'll help.",
      ]},
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    updated: "2026-08-01",
    intro:
      "These terms govern your use of the CodeLexer website. Engagements for services are governed by a separate signed agreement.",
    sections: [
      { heading: "Use of the site", body: [
        "You may browse and use this website for lawful purposes. Don't attempt to disrupt it, misuse it, or access areas you're not authorised to.",
      ]},
      { heading: "Intellectual property", body: [
        "The content, branding and design of this site are owned by CodeLexer unless stated otherwise. You may reference our public content with attribution, but not republish it as your own.",
      ]},
      { heading: "No warranty on site content", body: [
        "Website content is provided as-is for general information. It isn't professional advice and doesn't create a client relationship, that begins only with a signed engagement.",
      ]},
      { heading: "Limitation of liability", body: [
        "To the extent permitted by law, CodeLexer isn't liable for indirect or consequential losses arising from use of the website.",
      ]},
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    updated: "2026-08-01",
    intro:
      "We keep cookies to a minimum and default to the most privacy-preserving option.",
    sections: [
      { heading: "Essential cookies", body: [
        "A small number of cookies are needed for the site to function and stay secure. These are always on.",
      ]},
      { heading: "Analytics", body: [
        "If we use privacy-first analytics, it's to understand aggregate usage, never to track you individually across the web. You can opt out at any time.",
      ]},
      { heading: "Managing cookies", body: [
        "You can clear or block cookies in your browser settings. Essential functionality may be affected if you block the required ones.",
      ]},
    ],
  },
  {
    slug: "dpa",
    title: "Data Processing Addendum",
    updated: "2026-08-01",
    intro:
      "When we process personal data on your behalf during an engagement, this addendum sets the terms. It supplements the signed services agreement.",
    sections: [
      { heading: "Roles", body: [
        "For client data we handle during a project, you are the controller and CodeLexer is the processor, acting on your documented instructions.",
      ]},
      { heading: "Security measures", body: [
        "We apply appropriate technical and organisational measures, access controls, encryption in transit and at rest where applicable, and least-privilege by default.",
      ]},
      { heading: "Sub-processors", body: [
        "We use vetted sub-processors only as needed and remain responsible for their compliance. A current list is available on request.",
      ]},
      { heading: "International transfers", body: [
        "Where data moves across borders, we rely on recognised transfer mechanisms such as Standard Contractual Clauses.",
      ]},
    ],
  },
  {
    slug: "security",
    title: "Security Statement",
    updated: "2026-08-01",
    intro:
      "Security is assumed, not bolted on. This statement summarises how we protect information across our work.",
    sections: [
      { heading: "Our approach", body: [
        "We engineer as if the breach already happened: least-privilege access, defence in depth, and secure defaults. Security is part of design review, not an afterthought.",
      ]},
      { heading: "Standards we work to", body: [
        "We align with SOC 2 practices and adapt to the standard your domain requires, ISO 27001, HIPAA, PCI-DSS, GDPR and WCAG/508, scoped per engagement.",
      ]},
      { heading: "Reporting a vulnerability", body: [
        "Found something? Email us with the details and we'll acknowledge quickly and work with you on a fix. We appreciate responsible disclosure.",
      ]},
    ],
  },
];
