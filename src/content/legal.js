/* Privacy Policy and Terms of Service.
 *
 * ⚠ TEMPLATE TEXT. It is written to match what this site actually does today
 * (a contact form, a newsletter sign-up, a theme preference stored in the
 * browser, no analytics yet) and to follow common practice — but it is not
 * legal advice. Have a lawyer read it, and update it, before the site goes
 * live. In particular confirm: the governing-law paragraph in the Terms, the
 * retention periods, and the list of providers once hosting, email delivery
 * and analytics are chosen.
 *
 * Shape: { title, updated, intro, sections: [{ id, title, paras?, list? }] }
 * Each section renders its paragraphs, then its bullet list.
 */

import { COMPANY } from "./site";

const UPDATED = "13 October 2026";

export const PRIVACY = {
  title: "Privacy Policy",
  updated: UPDATED,
  intro: `${COMPANY.name} (“we”, “us”) builds software for clients from ${COMPANY.location}. This policy explains what personal information we collect through this website, why, and the choices you have. We have tried to keep it short and plain.`,
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      paras: [
        `${COMPANY.name} is the controller of the personal information described here. You can reach us at ${COMPANY.email} or by post at our studio in ${COMPANY.location}.`,
      ],
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      paras: ["We only collect what you give us or what a browser sends automatically:"],
      list: [
        "Enquiries — when you use the contact form we receive your name, email address, company, the service you are interested in, your budget range and your message.",
        "Newsletter — if you subscribe in the footer, your email address.",
        "Technical data — like most websites, our hosting provider may keep basic server logs (IP address, browser type, pages requested, time) for security and reliability.",
        "On your device — we store your light/dark theme choice and your cookie choice in your browser’s local storage so the site remembers them.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      list: [
        "To reply to your enquiry and, if we work together, to prepare a scope, timeline and quote.",
        "To send the newsletter you asked for. You can stop it at any time.",
        "To keep the site secure, fix problems and understand — in aggregate — how it is used, if you accept analytics.",
        "To meet legal obligations.",
      ],
      paras: ["We do not sell your personal information, and we do not use it to make automated decisions about you."],
    },
    {
      id: "cookies",
      title: "Cookies and local storage",
      paras: [
        "Essential storage is always on: it remembers your theme and your cookie choice. We do not currently use analytics or advertising cookies.",
        "If we add analytics or marketing tools later, they will only run if you have chosen “Accept all” in the cookie notice, and this page will be updated first. You can change your mind by clearing this site’s data in your browser; the notice will then ask again.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      paras: [
        "Only with service providers that help us run the site and talk to you — for example web hosting, form and email delivery, and (if enabled) analytics — and only so far as they need it to do that job. They are bound to keep it confidential. We may also disclose information where the law requires it.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      list: [
        "Enquiries — for as long as needed to handle the conversation and any project that follows, and for a reasonable period afterwards.",
        "Newsletter — until you unsubscribe.",
        "Server logs — for a short, routine period set by our hosting provider.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      paras: [
        `You can ask us to show you the information we hold about you, correct it, delete it, or stop using it; you can also withdraw consent you have given and unsubscribe from the newsletter at any time. Write to ${COMPANY.email} and we will respond within a reasonable time. If you are not happy with our answer you may complain to your local data-protection authority.`,
      ],
    },
    {
      id: "security",
      title: "Security",
      paras: [
        "We use reasonable technical and organisational measures to protect your information. No system is completely secure, so we cannot promise absolute security.",
      ],
    },
    {
      id: "links",
      title: "Other websites",
      paras: [
        "Our work pages link to products we built and to app stores. Those sites have their own privacy practices, which we do not control.",
      ],
    },
    {
      id: "children",
      title: "Children",
      paras: ["This website is for businesses and is not directed at children, and we do not knowingly collect their information."],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paras: [
        "If we change this policy we will update the date at the top. If a change is significant we will make that clear on the site.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paras: [`Questions about this policy: ${COMPANY.email}, ${COMPANY.location}.`],
    },
  ],
};

export const TERMS = {
  title: "Terms of Service",
  updated: UPDATED,
  intro: `These terms cover your use of the ${COMPANY.name} website. They are not the contract for any project — that is a separate written agreement, described below.`,
  sections: [
    {
      id: "using-the-site",
      title: "Using this website",
      paras: [
        "By using this site you agree to these terms. If you do not agree, please do not use it. You must use it lawfully and must not try to disrupt it, probe it for weaknesses, scrape it at a rate that harms it, or misuse the contact and newsletter forms.",
      ],
    },
    {
      id: "our-services",
      title: "Our services",
      paras: [
        "What this site says about our services, timelines and results is a general description, not an offer. Any work we do for you is covered by a written agreement or statement of work that sets out the scope, the schedule, the fees and who owns what. If that agreement and this site disagree, the agreement wins.",
      ],
    },
    {
      id: "enquiries",
      title: "Enquiries and quotes",
      paras: [
        "Sending an enquiry does not create a contract between us. A quote or proposal only binds either of us once it is accepted in writing, on the terms stated in it.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      paras: [
        `The site’s design, text, code and graphics belong to ${COMPANY.name} or its licensors and may not be copied or reused without permission. Ownership of work we deliver to a client is set out in the agreement for that project.`,
      ],
    },
    {
      id: "portfolio",
      title: "Portfolio and third-party names",
      paras: [
        "Product names, logos and screenshots on our work pages belong to their owners and are shown only as examples of work we have done. Their appearance here does not imply endorsement by them.",
      ],
    },
    {
      id: "disclaimer",
      title: "No warranty",
      paras: [
        "We work to keep the site accurate and available, but it is provided “as is”, without promises that it will be error-free, uninterrupted or that its content is complete or current.",
      ],
    },
    {
      id: "liability",
      title: "Limit of liability",
      paras: [
        `To the extent the law allows, ${COMPANY.name} is not liable for any indirect or consequential loss arising from your use of this website. Nothing here limits liability that cannot be limited by law.`,
      ],
    },
    {
      id: "governing-law",
      title: "Governing law",
      paras: [
        "These terms are governed by the laws of India, and the courts at Lucknow, Uttar Pradesh have jurisdiction over any dispute about them, unless a project agreement says otherwise.",
      ],
    },
    {
      id: "changes",
      title: "Changes",
      paras: ["We may update these terms. The date above shows the latest version; continuing to use the site means you accept the current one."],
    },
    {
      id: "contact",
      title: "Contact",
      paras: [`Questions about these terms: ${COMPANY.email}, ${COMPANY.location}.`],
    },
  ],
};
