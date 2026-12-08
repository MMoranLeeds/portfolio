import { approachSections } from "./portfolio";
import { featuredPeerReviews } from "./peerReviews";

const beckyRecommendation = featuredPeerReviews().find(
  (review) => review.id === "becky-lovell-2026",
);
if (!beckyRecommendation?.fullQuote?.length)
  throw new Error("CV requires Becky's full LinkedIn recommendation");

// Curated verbatim excerpts, with an ellipsis marking the omitted source text.
const beckyCvExcerpts = [
  "He has a remarkable ability to balance business goals with real user needs, always backing up his design decisions with research and data rather than assumptions.",
  "Matt also has an impressive depth of technical knowledge, which allows him to collaborate seamlessly with engineers and make well-informed design decisions.",
];
for (const excerpt of beckyCvExcerpts) {
  if (!beckyRecommendation.fullQuote.join(" ").includes(excerpt))
    throw new Error(
      "CV recommendation excerpts must match Becky's original wording",
    );
}

// One content model serves the public CV and its printed PDF.
// The CV profile and AI emphasis are tailored here; other tools and the recommendation reuse portfolio content.
export const cv = {
  summary:
    "Lead Product Designer with 13+ years across global e-commerce, B2B SaaS and internal enterprise systems. Combine user-centred product design, accessibility and design-system ownership with hands-on frontend delivery. Set design direction, mentor colleagues and work across product teams, using research and AI-assisted prototyping to shape and deliver coherent experiences.",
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
            "Led Huugo, Fruugo’s AI shopping assistant, from standalone proof of concept to integration across 10 marketplaces, owning UX and substantial frontend delivery.",
            "Designed editable prompts, product recommendations, comparison and basket interactions across desktop and mobile, keeping conventional browsing available alongside the assistant.",
            "Created reusable AI agents and skills for prototyping and campaign assets, incorporating human review, brand guidance and third-party IP guardrails.",
            "Set design direction, mentor colleagues and lead recruitment and onboarding. Introduced embedded designers and shared reviews to maintain consistency across product teams.",
          ],
        },
        {
          title: "Research & commercial impact",
          items: [
            "Led the worldwide cookie consent redesign with Legal, making accept, customise and reject choices explicit and evaluating the changes through staged production rollout.",
            "Redesigned merchant onboarding with Sales and Technical Integration, grouping document uploads, clarifying financial guidance and moving technical questions to the relevant stage.",
            "Led a contextual multilingual audit and typography and language-control improvements across shopper and merchant products. Used Opportunity Solution Trees to connect research findings with opportunities and compare solutions with colleagues.",
          ],
        },
        {
          title: "Accessibility & shared systems",
          items: [
            "Owned Fruugo’s company-wide WCAG Level AA audit, coordinating Design, Engineering and Legal to prioritise accessibility improvements and support European Accessibility Act (EAA) readiness.",
            "Created and maintain Fruugo’s shared design system, aligning Figma components, interaction patterns and documentation with React components in Storybook.",
            "Connected Figma and the component library through Claude Code and Model Context Protocol (MCP), demonstrating reviewed updates in both directions while retaining existing engineering approval processes.",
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
      quoteParagraphs: [beckyCvExcerpts.join(" … ")],
      context: `${beckyRecommendation.fullQuoteContext} · Excerpt`,
    },
  ],
};
