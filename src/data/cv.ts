import { approachSections } from "./portfolio";
import { featuredPeerReviews } from "./peerReviews";

const beckyRecommendation = featuredPeerReviews().find(
  (review) => review.id === "becky-lovell-2026",
);
if (!beckyRecommendation?.fullQuote?.length)
  throw new Error("CV requires Becky's full LinkedIn recommendation");

// One content model serves the public CV and its printed PDF.
// The CV profile and AI emphasis are tailored here; other tools and the recommendation reuse portfolio content.
export const cv = {
  summary:
    "Lead Product Designer with 13+ years across global e-commerce, B2B SaaS and internal enterprise systems. Led UX and substantial frontend delivery for Huugo, Fruugo’s AI shopping assistant, now live across 10 marketplaces worldwide. Combine user-centred design, AI-assisted prototyping and hands-on implementation with design-system ownership, accessibility and mentoring. Connect conversational AI with familiar search and browsing, keeping user choice and human review central to the experience and delivery workflow.",
  location: "West Yorkshire",
  education: {
    institution: "University of Derby",
    qualification: "BA (Hons) Graphic Design, 2:1",
  },
  skillGroups: [
    {
      title: "Research & strategy",
      items: [
        "User interviews",
        "Usability testing",
        "Journey analysis",
        "Opportunity Solution Trees",
        "A/B testing",
      ],
    },
    {
      title: "Design & accessibility",
      items: [
        "Product and interaction design",
        "Conversational AI design",
        "Accessibility specialist",
        "Localisation",
        "Design system ownership and governance",
        "Responsive design",
        "AI-assisted prototyping",
      ],
    },
    {
      title: "Leadership",
      items: [
        "Design direction",
        "Recruitment and onboarding",
        "Mentoring",
        "Stakeholder alignment",
        "Embedded designers",
        "Agile Scrum",
      ],
    },
  ],
  tools: (
    approachSections.find((section) => section.id === "technical-skills")
      ?.skillGroups ?? []
  ).map((group) =>
    group.title === "AI-assisted workflows"
      ? {
          ...group,
          items: [
            "Claude Code",
            "ChatGPT",
            "Gemini",
            "Custom agents and skills",
            "Figma MCP",
          ],
        }
      : group,
  ),
  experience: [
    {
      organisation: "Fruugo",
      dates: "January 2022 to present",
      role: "Lead UI UX Designer",
      summary:
        "Lead UX and UI across Fruugo’s global marketplace, AI shopping assistant, B2B Merchant Portal and onboarding, combining product direction with hands-on design and delivery.",
      achievementGroups: [
        {
          title: "AI product design & leadership",
          items: [
            "Led UX and substantial frontend delivery for Huugo, Fruugo’s AI shopping assistant, from standalone proof of concept to integration across 10 marketplaces worldwide.",
            "Designed editable prompts, product recommendations, comparison and basket interactions, connecting conversational AI with conventional search and category browsing across desktop and mobile.",
            "Created custom AI agents and skills for prototyping and campaign assets, with human review, brand consistency and third-party IP guardrails built into the workflow.",
            "Set design direction, mentor colleagues and lead recruitment and onboarding. Introduced embedded designers and shared reviews to maintain consistency across product teams.",
          ],
        },
        {
          title: "Research & commercial impact",
          items: [
            "Led the cookie consent redesign with Legal, introducing clearer wording, visible choices and staged production evaluation before worldwide rollout.",
            "Redesigned B2B merchant onboarding with Sales and Technical Integration, clarifying financial guidance, grouping document uploads and moving technical questions to the stage where teams needed them.",
            "Led a contextual multilingual audit and typography and language-control improvements across shopper and merchant products. Used Opportunity Solution Trees to connect research findings with opportunities and compare solutions with colleagues.",
          ],
        },
        {
          title: "Accessibility & shared systems",
          items: [
            "Owned the company-wide WCAG Level AA audit as primary contact, coordinating improvements across Design, Engineering, and Legal to ensure European Accessibility Act (EAA) readiness.",
            "Created and maintain Fruugo’s shared design system, aligning Figma components, interaction patterns and documentation with React components in Storybook. Integrated Claude Code and Model Context Protocol (MCP) for bidirectional updates, retaining human design review and existing commit and code-review processes before production.",
          ],
        },
      ],
    },
    {
      organisation: "Incommunities Housing Association",
      dates: "2019 to 2022",
      role: "UI/UX design and frontend development",
      summary:
        "Internal housing applications used by Legal, Finance, Customer Service and other teams to coordinate housing and property-condition work.",
      achievements: [
        "Led UX/UI design and frontend development, replacing inconsistent Bootstrap themes with a shared design system while preserving familiar workflows.",
        "Made applications usable on desktop, tablet and mobile, enabling staff to complete tasks away from the office.",
        "Recruited and onboarded designers, sharing design direction and supporting their work.",
      ],
    },
    {
      organisation: "networx Recruitment",
      dates: "2013 to 2019",
      role: "Design, progressing to Senior Designer",
      summary:
        "B2B applicant tracking software for national and local employers and internal account management and sales teams.",
      achievements: [
        "Designed campaign management, application handling, configurable branding and video interviews for the employer-facing ATS.",
        "Designed and built accessible candidate journeys across vacancy search, branded applications, document uploads, onboarding and HR portal integration.",
        "Used Sass variables, mixins and reusable frontend patterns to maintain consistent interfaces across recruitment products and client branding.",
        "Worked directly with clients, recruited two designers and supported junior colleagues.",
      ],
    },
  ],
  independentProjects: [
    {
      name: "Accessible Trades",
      url: "https://accessibletrades.co.uk/",
      summary:
        "Created and launched a service for finding home-adaptation specialists, used and shared internally by the MND Association. Own research, UX/UI, Vue frontend, Node.js API, administration tools and maintenance.",
    },
    {
      name: "NextRamble",
      url: "https://nextramble.co.uk/",
      summary:
        "Created and launched a group-walking service for comparing routes and planning outings. Own product direction, UX/UI, Vue development, Firebase integration and ongoing improvements.",
    },
  ],
  recommendations: [
    {
      ...beckyRecommendation,
      quoteParagraphs: beckyRecommendation.fullQuote,
      context: beckyRecommendation.fullQuoteContext,
    },
  ],
};
