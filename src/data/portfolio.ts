import { fruugoAudience as audience } from "./fruugoAudience";
import type { PortfolioSection } from "@/types/portfolio";

// Shared positioning keeps the CV and portfolio opening consistent.
export const designerPositioning = {
  tagline:
    "Lead Product Designer (UX) specialising in AI-ready design systems, accessibility and AI products.",
  summary: `Lead Product Designer (UX) with 13+ years across global e-commerce, B2B SaaS and internal enterprise systems. I specialise in AI-ready design systems, accessibility and AI products, combining design direction and mentoring with hands-on prototyping in React, Vue and TypeScript. At Fruugo, I design across shopper and merchant products for a marketplace reporting ${audience.visits.headline} website visits in ${audience.visitYear}, spanning ${audience.countries} countries.`,
} as const;

export const introduction = {
  headline: "Turning customer insights into clear, accessible products.",
  emphasis: [
    "AI-ready design systems, accessibility and AI products",
    "React, Vue and TypeScript",
    "300 million website visits in 2025",
    "40+ countries",
    "10 marketplaces",
  ],
  source: audience.source,
  paragraphs: [
    designerPositioning.summary,
    "My work connects customer-facing shopping with B2B merchant tools and onboarding. I led UX and substantial frontend delivery for Huugo, Fruugo’s AI shopping assistant, now live across 10 marketplaces. I also connect Figma and maintained React components through Claude Code and MCP, with reviewed updates between design and implementation.",
    "Alongside my role, I take independent products from idea to launch, including Accessible Trades and NextRamble. They give me end-to-end responsibility for product direction, design, implementation and ongoing improvement.",
  ],
} as const;

export const approachSections: readonly PortfolioSection[] = [
  {
    id: "user-research-and-insights",
    number: "03",
    navLabel: "User research & insights",
    title: "User research & insights",
    emphasis: [
      "GA4",
      "Hotjar",
      "surveys and interviews",
      "B2B and B2C users",
      "applicant tracking system (ATS)",
      "A/B testing",
      "Maze",
      "Opportunity Solution Trees (OSTs)",
    ],
    paragraphs: [
      "I combine quantitative and qualitative research to understand where people struggle and which problems need our attention. GA4 helps me investigate journeys and drop-off points, while Hotjar recordings and heatmaps show how people interact with the interface.",
      "I use surveys and interviews with B2B and B2C users to understand the reasons behind that behaviour. Designing an employer-facing applicant tracking system (ATS) alongside candidate application journeys taught me to consider how administrative decisions affect the external experience. I connect user findings with business and operational needs.",
      "I use Opportunity Solution Trees (OSTs) to involve colleagues from across the organisation in discovery. We connect evidence with opportunities and explore several possible solutions before agreeing what to investigate and test.",
      "I also use production A/B testing and Maze to explore design changes. My Maze work includes internal prototype testing. After release, I review behaviour and feedback to understand what changed and where more work is needed.",
    ],
  },
  {
    id: "accessibility-and-systems",
    number: "04",
    navLabel: "Accessibility & systems",
    title: "Accessibility & systems",
    emphasis: [
      "company-wide accessibility audit",
      "primary contact",
      "European Accessibility Act readiness",
      `${audience.visits.headline} website visits in ${audience.visitYear}`,
      `${audience.countries} countries`,
      "WCAG Level AA",
      "Figma library",
      "shared design system",
      "desktop, tablet and mobile",
      "React",
      "Storybook",
      "Google Material Symbols",
    ],
    paragraphs: [
      `I owned Fruugo's company-wide accessibility audit and coordinated improvements across shopper and merchant products for a marketplace reporting ${audience.visits.headline} website visits in ${audience.visitYear}, across ${audience.countries} countries. As the primary contact, I brought Design, Engineering and Legal together to prioritise barriers against WCAG Level AA and saw the agreed work through to completion, supporting European Accessibility Act readiness. My frontend experience helped me turn findings into practical implementation guidance, connecting technical changes with their impact on users.`,
      "At Incommunities, I created a shared design system across internal housing applications used by Legal, Finance, Customer Service and other teams. I redesigned and developed interfaces for desktop, tablet and mobile, preserving familiar workflows while replacing inconsistent Bootstrap themes. This enabled staff to update systems away from the office.",
      `I own Fruugo's Figma library, which I created with reusable components, interaction patterns, documentation and multilingual prototypes. I work with frontend developers to align it with React components in Storybook, and review implementations with the other designers.`,
      "Internal and external designers use the library to build realistic prototypes without recreating established patterns for each project. I maintain it as requirements change, including flexible slots where components need to accommodate different content.",
      "I also standardised iconography using Google Material Symbols, replacing several separate libraries with a shared set across Marketplace and merchant tools. Clear labels, keyboard interaction, visible focus and feedback remain part of how we use those components.",
    ],
    links: [
      {
        label: "Read the design system case study",
        to: "/work/design-system-integration",
      },
    ],
  },
  {
    id: "leadership-and-collaboration",
    number: "05",
    navLabel: "Leadership & collaboration",
    title: "Leadership & collaboration",
    emphasis: [
      "design direction",
      "embedded designers",
      "end-to-end recruitment",
      "onboarding",
      "Mentoring",
      "atomic design",
    ],
    paragraphs: [
      "I have developed six designers across networx, Incommunities and Fruugo, supporting through coaching on UX best practice, accessibility and design systems, design reviews and pairing on live work. At Fruugo, I supported a colleague’s progression to Lead UX Designer.",
      "I set design direction across Fruugo’s B2B merchant software and consumer marketplace, working with Product and Engineering to keep customer journeys and shared patterns coherent.",
      `I worked with Product to introduce embedded designers into the Shop, Retailer and Onboarding teams. This gave each product team a named design contact involved in its day-to-day work. We meet weekly to share findings, support one another and maintain consistency across products.`,
      `I have led end-to-end recruitment and onboarding for designers across Fruugo, Incommunities and networx. At Fruugo, this included maternity cover and a permanent position. I defined roles, worked with HR and recruitment on shortlisting, and interviewed candidates alongside my delivery work. I then handled onboarding, including software access, product context and a clear route to support.`,
      `Mentoring is part of how I work day to day. During our move from Adobe XD to Figma, I shared what I had learned about the tools and frontend implementation. I also helped designers apply atomic design so they could work confidently with reusable components.`,
      `For a recent CTA update across Marketplace and the Merchant Portal, another designer and I agreed the shared approach. She then owned the Marketplace research and design changes across the affected pages. This let us improve consistency across products while giving her ownership of a substantial piece of work.`,
    ],
  },
  {
    id: "technical-skills",
    number: "06",
    navLabel: "Technical skills",
    title: "Technical skills",
    emphasis: [
      "prototype interfaces",
      "frontend implementation",
      "repeatable workflow for SaaS-style product videos",
      "bidirectional updates",
      "Claude and MCP",
      "Recordly",
      "review the output against the user need",
    ],
    paragraphs: [
      `I use AI to explore ideas, prototype interfaces and reduce repetitive work. For Huugo, Fruugo's AI shopping assistant, I took a standalone proof of concept into marketplace integration, starting with the Netherlands. I created reusable workflows for country-specific scenes, character variants and campaign assets, including 156 advertising variants across 13 languages and 12 sizes. These reduced repetitive production work for Design and Marketing, with human review and third-party IP guardrails retained.`,
      `I developed a repeatable workflow for SaaS-style product videos, combining AI-assisted production with screen recordings made in Recordly. This lets me produce videos independently with a short turnaround, bringing together work that would typically involve several contributors. I applied the workflow to create a product video for Accessible Trades.`,
      `Building on design-system work since networx, I connected Fruugo’s maintained component library with Figma through Claude and MCP. The workflow is available to Design and Frontend for reviewed updates between design and code, with code changes following our existing commit and review process.`,
      "I am also exploring native Android design through NextRamble, using Material 3 in Figma and a working Jetpack Compose build tested locally on my Samsung Galaxy S23 FE.",
      `I give these workflows clear constraints and review the output against the user need. The aim is to make useful approaches repeatable for the wider team, while keeping design decisions and implementation quality under our control.`,
    ],
    skillsIntro:
      "My work combines design and research tools with hands-on development. I use these across discovery, prototyping, implementation and ongoing product improvements.",
    skillGroups: [
      {
        title: "Design & prototyping",
        items: ["Figma", "Adobe Creative Cloud"],
      },
      {
        title: "Research & evaluation",
        items: ["Maze", "Hotjar", "Google Analytics 4 (GA4)"],
      },
      {
        title: "Collaboration & planning",
        items: ["Mural", "Lucidchart", "Jira"],
      },
      {
        title: "Frontend development",
        items: ["Vue 3", "React", "TypeScript", "JavaScript", "HTML", "CSS"],
      },
      {
        title: "Backend & data",
        items: ["Node.js", "Express", "SQLite"],
      },
      {
        title: "AI-assisted workflows",
        items: [
          "Claude",
          "ChatGPT",
          "Gemini",
          "Custom Agent Workflows",
          "Research Synthesis",
        ],
      },
    ],
    links: [
      {
        label: "Explore the connected design-system workflow",
        to: "/work/design-system-integration",
      },
      {
        label: "Read the native Android case study",
        to: "/work/nextramble-android",
      },
      { label: "Read the Huugo case study", to: "/work/huugo-from-fruugo" },
      {
        label: "See the Accessible Trades video workflow",
        to: "/work/accessible-trades#ai-video-workflow",
      },
    ],
  },
];

export const projectSection: PortfolioSection = {
  id: "accessible-trades",
  number: "06",
  navLabel: "Accessible Trades",
  title: "Creating and growing Accessible Trades",
  paragraphs: [
    "Alongside my day-to-day role, I created Accessible Trades, a nationwide service helping people find and research companies that may provide accessible home adaptations. I continue to maintain and develop it as user needs emerge.",
    "Research into the problem area helped me identify a gap in how people discover relevant companies and navigate the adaptation process. Needs vary from person to person, depending on their circumstances, their home and what they want to do more independently.",
    "The challenge reaches beyond finding a tradesperson. People may be navigating changes to their health, mobility or independence while trying to understand unfamiliar services and make important decisions about their home.",
    "I took the product through discovery, design and technical implementation, bringing together company discovery, supporting evidence and practical planning guidance. Handling the process end to end meant taking responsibility for the wider journey, the interface and the working service.",
    "Accessible Trades helps people explore their needs, save potential companies and prepare questions before making contact. It also supports the surrounding decisions, including assessments, funding, permissions and comparing quotations.",
    "An important part of the approach is making the limits of the information clear. A company record or supporting source can help someone research their options, but it does not establish whether that company is right for their circumstances.",
    "The service reflects my wider commitment to championing accessibility throughout my work. Building and supporting a live product alongside my full-time role gives me a practical way to apply that commitment, helping people make progress with a clearer understanding of their options.",
  ],
};

export const navigation = [
  { id: "introduction", number: "01", label: "Introduction" },
  { id: "case-studies", number: "02", label: "Case studies" },
  ...approachSections.map(({ id, number, navLabel }) => ({
    id,
    number,
    label: navLabel,
  })),
  {
    id: "testimonials-and-experience",
    number: "07",
    label: "Testimonials & experience",
  },
  { id: "contact", number: "08", label: "Contact" },
] as const;

export const successMeasurement = {
  title: "How I measure success",
  paragraphs: [
    "I match evaluation to the question: staged production comparisons for released changes, GA4 journey and drop-off analysis, Hotjar recordings, and Maze task testing for prototypes. I use post-release reviews and feedback to understand whether a change addresses the original problem.",
    "I distinguish delivery evidence, such as a live rollout or a reviewed accessibility fix, from evidence of improved user behaviour. Sequential comparisons and small samples need qualification, and a release alone does not establish a conversion improvement.",
    "Some results are commercially confidential. I can explain the evaluation approach, my decisions and what the evidence can and cannot establish without sharing restricted figures.",
  ],
} as const;
